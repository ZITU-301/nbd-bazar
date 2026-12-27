import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import seedData from '../data/products.json'
import { COMMERCE } from '../data/site'
import { districtZone } from '../data/districts'
import { KEYS, readStore, writeStore } from '../utils/storage'
import { cloud } from '../utils/cloud'
import { makeOrderId } from '../utils/format'
import { productImage } from '../utils/productArt'
import { triggerFlyToCart } from '../utils/flyToCart'
import { useToast } from './ToastContext'
import { useSettings } from './SettingsContext'

/**
 * StoreContext owns everything that is "the shop":
 * catalogue, cart, wishlist, compare list, orders, coupon and recently viewed.
 * Everything persists to localStorage (no backend).
 */
const StoreContext = createContext(null)

const lineKey = (id, color, size) => `${id}__${color || '-'}__${size || '-'}`

export function StoreProvider({ children }) {
  const { toast } = useToast()
  const { t, L } = useSettings()

  /* ------------------------------- catalogue ------------------------------- */
  /* The catalogue is editable in the demo admin and persisted to localStorage.
     A saved copy may predate newly added product fields (e.g. `image`), so we
     merge it over the seed record-by-record: saved edits win, anything the
     saved copy is missing falls back to the current seed. */
  const [catalog, setCatalog] = useState(() => {
    const saved = readStore('catalog', null)
    if (!Array.isArray(saved) || !saved.length) return seedData.products
    const seedById = new Map(seedData.products.map((p) => [p.id, p]))
    return saved.map((p) => (seedById.has(p.id) ? { ...seedById.get(p.id), ...p } : p))
  })

  const categories = seedData.categories

  /* -------------------------------- cart ---------------------------------- */
  const [cart, setCart] = useState(() => readStore(KEYS.cart, []))
  const [wishlist, setWishlist] = useState(() => readStore(KEYS.wishlist, []))
  const [compare, setCompare] = useState(() => readStore(KEYS.compare, []))
  const [orders, setOrders] = useState(() => readStore(KEYS.orders, []))
  const [recent, setRecent] = useState(() => readStore(KEYS.recent, []))
  const [coupon, setCoupon] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  /* ------------------------------ persistence ------------------------------ */
  /* Note: block bodies on purpose — writeStore returns a boolean, and an
     effect must never return anything except a cleanup function. */
  useEffect(() => {
    writeStore('catalog', catalog)
  }, [catalog])
  useEffect(() => {
    writeStore(KEYS.cart, cart)
  }, [cart])
  useEffect(() => {
    writeStore(KEYS.wishlist, wishlist)
  }, [wishlist])
  useEffect(() => {
    writeStore(KEYS.compare, compare)
  }, [compare])
  useEffect(() => {
    writeStore(KEYS.orders, orders)
  }, [orders])
  useEffect(() => {
    writeStore(KEYS.recent, recent)
  }, [recent])

  /* -------------------------------- cloud --------------------------------- */
  const report = useCallback(({ error } = {}) => {
    if (error) toast(error.message, { type: 'error' })
  }, [toast])

  useEffect(() => {
    if (!cloud) return
    const load = async () => {
      const { data: products, error } = await cloud.from('products').select('data')
      if (error) return report({ error })
      if (products.length) setCatalog(products.map((r) => r.data))
      // Row Level Security returns rows here only to the admin.
      const { data: all } = await cloud.from('orders').select('data').order('created_at', { ascending: false })
      if (all?.length) return setOrders(all.map((r) => r.data))
      const mine = await Promise.all(
        readStore(KEYS.orders, []).map(async (o) => {
          const { data } = await cloud.rpc('track_order', { order_id: o.id })
          return data ? { ...o, ...data } : o
        }),
      )
      setOrders(mine)
    }
    load()
  }, [report])

  /* ------------------------------- lookups -------------------------------- */
  const byId = useCallback((id) => catalog.find((p) => p.id === id), [catalog])
  const bySlug = useCallback((slug) => catalog.find((p) => p.slug === slug), [catalog])

  /** Cart rows joined with live product data. */
  const cartItems = useMemo(
    () =>
      cart
        .map((line) => {
          const product = catalog.find((p) => p.id === line.id)
          if (!product) return null
          return { ...line, product, lineId: line.key }
        })
        .filter(Boolean),
    [cart, catalog],
  )

  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart])

  const subtotal = useMemo(
    () => cartItems.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    [cartItems],
  )

  const discount = useMemo(
    () => (coupon === COMMERCE.couponCode ? Math.round(subtotal * (COMMERCE.couponPercent / 100)) : 0),
    [coupon, subtotal],
  )

  /* ------------------------------- cart API -------------------------------- */
  const addToCart = useCallback(
    (product, { qty = 1, color, size, silent = false, event } = {}) => {
      const key = lineKey(product.id, color, size)
      setCart((list) => {
        const found = list.find((l) => l.key === key)
        if (found) {
          return list.map((l) =>
            l.key === key ? { ...l, qty: Math.min(l.qty + qty, product.stock || 99) } : l,
          )
        }
        return [
          ...list,
          { key, id: product.id, qty: Math.min(qty, product.stock || 99), color, size },
        ]
      })
      if (event) triggerFlyToCart(event, productImage(product, 0))
      if (!silent) toast(t('addedToCart'), { type: 'success' })
    },
    [t, toast],
  )

  const updateQty = useCallback(
    (key, qty) => {
      setCart((list) =>
        list.map((l) => {
          if (l.key !== key) return l
          const stock = catalog.find((p) => p.id === l.id)?.stock ?? 999
          return { ...l, qty: Math.max(1, Math.min(qty, stock)) }
        }),
      )
    },
    [catalog],
  )

  const removeFromCart = useCallback(
    (key) => {
      setCart((list) => list.filter((l) => l.key !== key))
      toast(t('remove'), { type: 'default' })
    },
    [t, toast],
  )

  const clearCart = useCallback(() => setCart([]), [])

  /* ------------------------------- coupon --------------------------------- */
  const applyCoupon = useCallback(
    (code) => {
      const clean = String(code || '').trim().toUpperCase()
      if (clean === COMMERCE.couponCode) {
        setCoupon(clean)
        toast(t('couponApplied', { code: clean }), { type: 'success' })
        return true
      }
      setCoupon(null)
      toast(t('couponInvalid'), { type: 'error' })
      return false
    },
    [t, toast],
  )

  const removeCoupon = useCallback(() => {
    setCoupon(null)
    toast(t('couponRemoved'), { type: 'default' })
  }, [t, toast])

  /* ------------------------------ wishlist -------------------------------- */
  /* Note: the toast is fired *outside* the state updater. Updater functions run
     during React's render phase, so calling another setState (the toast) from
     inside them logs "Cannot update a component while rendering a different
     component" and can drop the message. */
  const toggleWishlist = useCallback(
    (id) => {
      const has = wishlist.includes(id)
      setWishlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
      toast(has ? t('remove') : t('inWishlist'), { type: has ? 'default' : 'success' })
    },
    [wishlist, t, toast],
  )

  /* ------------------------------- compare -------------------------------- */
  const toggleCompare = useCallback(
    (id) => {
      if (compare.includes(id)) {
        setCompare((list) => list.filter((x) => x !== id))
        return
      }
      if (compare.length >= COMMERCE.maxCompare) {
        toast(t('compareLimit'), { type: 'error' })
        return
      }
      setCompare((list) => [...list, id])
    },
    [compare, t, toast],
  )

  const clearCompare = useCallback(() => setCompare([]), [])

  /* ----------------------------- recently viewed ---------------------------- */
  const addRecent = useCallback((id) => {
    setRecent((list) => [id, ...list.filter((x) => x !== id)].slice(0, COMMERCE.recentLimit))
  }, [])

  /* ------------------------------- orders --------------------------------- */
  const placeOrder = useCallback(
    async ({ customer, payment, items, totals, zone }) => {
      const id = makeOrderId()
      const now = new Date().toISOString()
      const order = {
        id,
        createdAt: now,
        status: 'placed',
        timeline: [{ status: 'placed', at: now }],
        customer,
        payment,
        zone,
        items: items.map((l) => ({
          id: l.product.id,
          slug: l.product.slug,
          name: l.product.name,
          nameBn: l.product.nameBn,
          price: l.product.price,
          qty: l.qty,
          color: l.color,
          size: l.size,
          image: productImage(l.product, 0),
        })),
        totals,
      }
      if (cloud) {
        const { error } = await cloud.rpc('place_order', { o: order })
        if (error) {
          report({ error })
          return null
        }
      }
      setOrders((list) => [order, ...list])
      setCart([])
      setCoupon(null)
      return order
    },
    [report],
  )

  const updateOrderStatus = useCallback((orderId, status) => {
    const current = orders.find((o) => o.id === orderId)
    if (cloud && current) {
      const timeline = [...current.timeline, { status, at: new Date().toISOString() }]
      cloud.from('orders').update({ data: { ...current, status, timeline } }).eq('id', orderId).then(report)
    }
    setOrders((list) =>
      list.map((o) =>
        o.id === orderId
          ? { ...o, status, timeline: [...o.timeline, { status, at: new Date().toISOString() }] }
          : o,
      ),
    )
  }, [orders, report])

  const findOrder = useCallback(
    (orderId) => orders.find((o) => o.id.toLowerCase() === String(orderId || '').toLowerCase()),
    [orders],
  )

  /* ------------------------------- admin ---------------------------------- */
  const upsertProduct = useCallback((product) => {
    if (cloud) {
      const full = { ...catalog.find((p) => p.id === product.id), ...product }
      cloud.from('products').upsert({ id: product.id, data: full }).then(report)
    }
    setCatalog((list) => {
      const exists = list.some((p) => p.id === product.id)
      return exists ? list.map((p) => (p.id === product.id ? { ...p, ...product } : p)) : [product, ...list]
    })
  }, [catalog, report])

  const deleteProduct = useCallback((id) => {
    if (cloud) cloud.from('products').delete().eq('id', id).then(report)
    setCatalog((list) => list.filter((p) => p.id !== id))
  }, [report])

  const resetDemo = useCallback(() => {
    if (cloud) return window.location.reload()
    setCatalog(seedData.products)
    toast(t('resetDone'), { type: 'default' })
  }, [t, toast])

  const value = useMemo(
    () => ({
      catalog,
      categories,
      byId,
      bySlug,
      // cart
      cart,
      cartItems,
      cartCount,
      subtotal,
      discount,
      coupon,
      cartOpen,
      setCartOpen,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      // wishlist / compare / recent
      wishlist,
      toggleWishlist,
      compare,
      toggleCompare,
      clearCompare,
      recent,
      addRecent,
      // orders
      orders,
      placeOrder,
      updateOrderStatus,
      findOrder,
      // admin
      upsertProduct,
      deleteProduct,
      resetDemo,
      // helpers
      L,
    }),
    [
      catalog, categories, byId, bySlug, cart, cartItems, cartCount, subtotal, discount,
      coupon, cartOpen, addToCart, updateQty, removeFromCart, clearCart, applyCoupon,
      removeCoupon, wishlist, toggleWishlist, compare, toggleCompare, clearCompare,
      recent, addRecent, orders, placeOrder, updateOrderStatus, findOrder, upsertProduct,
      deleteProduct, resetDemo, L,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}

/** Delivery charge for a district based on its zone. */
export function deliveryChargeFor(district, subtotal) {
  if (subtotal >= COMMERCE.freeDeliveryOver) return 0
  return districtZone(district) === 'inside'
    ? COMMERCE.deliveryInsideDhaka
    : COMMERCE.deliveryOutsideDhaka
}
