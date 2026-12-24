import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Modal from '../components/ui/Modal'
import { useStore } from '../context/StoreContext'
import { useSettings } from '../context/SettingsContext'
import { useToast } from '../context/ToastContext'
import { COMMERCE } from '../data/site'
import { formatBDT, formatDate } from '../utils/format'
import { productImage } from '../utils/productArt'

const ORDER_STATUSES = ['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled']
const BADGES = ['', 'New', 'Best Seller', 'Trending', 'Premium', 'Limited', 'Sale']

/** Tiny slug helper for new products. */
const slugify = (s) =>
  String(s)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const blankProduct = (categories) => ({
  id: `nbd-${Math.random().toString(36).slice(2, 8)}`,
  slug: '',
  name: '',
  nameBn: '',
  category: categories[0]?.id || 'tasar',
  price: 1000,
  oldPrice: 0,
  rating: 4.6,
  reviewCount: 0,
  stock: 10,
  badge: '',
  accent: '#0A3B2A',
  origin: 'Dhaka',
  short: '',
  shortBn: '',
})

/**
 * Admin — a fully DEMO dashboard. It edits the catalogue/orders that live in
 * this browser only. There is no backend and nothing leaves the device.
 */
export default function Admin() {
  const { catalog, categories, orders, upsertProduct, deleteProduct, updateOrderStatus, resetDemo } =
    useStore()
  const { t, lang, L } = useSettings()
  const { toast } = useToast()

  const [tab, setTab] = useState('dashboard')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(null)

  /* ------------------------------- stats --------------------------------- */
  const stats = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + (o.totals?.total || 0), 0)
    const count = orders.length
    const avg = count ? Math.round(revenue / count) : 0
    const low = catalog.filter((p) => p.stock > 0 && p.stock <= COMMERCE.lowStockThreshold).length
    const out = catalog.filter((p) => p.stock <= 0).length
    return { revenue, count, avg, low, out }
  }, [orders, catalog])

  /* Sales split by category, derived from order line items. */
  const byCategory = useMemo(() => {
    const map = {}
    orders.forEach((o) =>
      (o.items || []).forEach((it) => {
        const product = catalog.find((p) => p.id === it.id)
        const cat = product?.category || 'other'
        map[cat] = (map[cat] || 0) + it.price * it.qty
      }),
    )
    const rows = Object.entries(map).map(([id, value]) => {
      const cat = categories.find((c) => c.id === id)
      return { id, label: cat ? L(cat, 'name') : id, value }
    })
    const max = Math.max(1, ...rows.map((r) => r.value))
    return { rows: rows.sort((a, b) => b.value - a.value), max }
  }, [orders, catalog, categories, L])

  /* ------------------------------ product form --------------------------- */
  const openNew = () => {
    setEditing(null)
    setForm(blankProduct(categories))
  }
  const openEdit = (product) => {
    setEditing(product)
    setForm({ ...blankProduct(categories), ...product })
  }
  const closeForm = () => {
    setEditing(null)
    setForm(null)
  }

  const setField = (key) => (e) => {
    const v = e.target.value
    setForm((f) => ({ ...f, [key]: v }))
  }

  const saveProduct = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      toast(lang === 'bn' ? 'পণ্যের নাম দিন।' : 'Please enter a product name.', { type: 'error' })
      return
    }
    const next = {
      ...form,
      name: form.name.trim(),
      nameBn: (form.nameBn || form.name).trim(),
      slug: form.slug?.trim() || slugify(form.name),
      price: Number(form.price) || 0,
      oldPrice: Number(form.oldPrice) || 0,
      stock: Number(form.stock) || 0,
      rating: Number(form.rating) || 4.5,
      reviewCount: Number(form.reviewCount) || 0,
      colors: form.colors || [{ name: 'Default', hex: '#0A3B2A' }],
      sizes: form.sizes || [],
      specs: form.specs || {},
      tags: form.tags || [],
      short: form.short || form.name,
      shortBn: form.shortBn || form.nameBn,
      description: form.description || form.short || form.name,
      descriptionBn: form.descriptionBn || form.shortBn || form.nameBn,
    }
    upsertProduct(next)
    toast(t('saveChanges'), { type: 'success' })
    closeForm()
  }

  const onDelete = (product) => {
    if (window.confirm(t('confirmDelete'))) {
      deleteProduct(product.id)
      toast(t('delete'), { type: 'default' })
    }
  }

  const tabs = [
    { id: 'dashboard', label: t('dashboard'), icon: 'dashboard' },
    { id: 'products', label: t('manageProducts'), icon: 'box' },
    { id: 'orders', label: t('manageOrders'), icon: 'package' },
  ]

  return (
    <div className="container-x py-6 sm:py-9">
      <Breadcrumbs items={[{ label: t('home'), to: '/' }, { label: t('adminTitle') }]} />

      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{t('adminTitle')}</h1>
          <p className="mt-1 text-sm text-ink-soft dark:text-green-200">{t('adminNotice')}</p>
        </div>
        <button type="button" onClick={resetDemo} className="btn-ghost !py-2 text-xs">
          <Icon name="refresh" size={15} />
          {t('resetDemo')}
        </button>
      </div>

      {/* demo notice */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-orange-300 bg-orange-50 px-4 py-3 text-sm text-orange-800 dark:border-orange-700 dark:bg-orange-950/50 dark:text-orange-200">
        <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
        <p>
          <b>{t('demoOnly')}</b> — {t('adminNotice')}
        </p>
      </div>

      {/* tabs */}
      <div className="mt-6 flex gap-1.5 overflow-x-auto rounded-full border border-cream-300 bg-cream-100 p-1 dark:border-green-700 dark:bg-green-900">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
              tab === tb.id
                ? 'bg-green-800 text-cream-50 shadow-soft dark:bg-green-400 dark:text-green-950'
                : 'text-ink-soft hover:text-ink dark:text-green-200'
            }`}
          >
            <Icon name={tb.icon} size={16} />
            {tb.label}
          </button>
        ))}
      </div>

      {/* ------------------------------ dashboard ------------------------------ */}
      {tab === 'dashboard' && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon="tag" label={t('revenue')} value={formatBDT(stats.revenue, lang)} tone="green" />
            <StatCard icon="package" label={t('orders')} value={stats.count} tone="orange" />
            <StatCard icon="scale" label={t('avgOrder')} value={formatBDT(stats.avg, lang)} tone="green" />
            <StatCard
              icon="alert"
              label={t('lowStock')}
              value={`${stats.low}${stats.out ? ` +${stats.out}` : ''}`}
              tone="orange"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            {/* recent orders */}
            <div className="card p-5">
              <h2 className="text-base font-semibold">{t('recentOrders')}</h2>
              {orders.length === 0 ? (
                <p className="mt-3 text-sm text-ink-soft dark:text-green-200">{t('noOrders')}</p>
              ) : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[440px] text-sm">
                    <thead>
                      <tr className="border-b border-cream-200 text-left text-xs uppercase tracking-wide text-ink-soft dark:border-green-800 dark:text-green-200">
                        <th className="py-2 pr-3 font-semibold">{t('orderNumber')}</th>
                        <th className="py-2 pr-3 font-semibold">{t('customer')}</th>
                        <th className="py-2 pr-3 font-semibold">{t('date')}</th>
                        <th className="py-2 text-right font-semibold">{t('amount')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 6).map((o) => (
                        <tr key={o.id} className="border-b border-cream-100 dark:border-green-800/60">
                          <td className="py-2.5 pr-3 font-mono text-xs">{o.id}</td>
                          <td className="py-2.5 pr-3">{o.customer?.name}</td>
                          <td className="py-2.5 pr-3 text-xs text-ink-mute">{formatDate(o.createdAt, lang)}</td>
                          <td className="py-2.5 text-right font-semibold">
                            {formatBDT(o.totals?.total || 0, lang)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* sales by category */}
            <div className="card p-5">
              <h2 className="text-base font-semibold">{t('salesByCategory')}</h2>
              {byCategory.rows.length === 0 ? (
                <p className="mt-3 text-sm text-ink-soft dark:text-green-200">
                  {lang === 'bn' ? 'এখনো কোনো বিক্রি নেই।' : 'No sales yet.'}
                </p>
              ) : (
                <div className="mt-4 space-y-3.5">
                  {byCategory.rows.map((r) => (
                    <div key={r.id}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{r.label}</span>
                        <span className="text-ink-mute">{formatBDT(r.value, lang)}</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-cream-200 dark:bg-green-800">
                        <div
                          className="h-full rounded-full bg-orange-500 transition-all"
                          style={{ width: `${Math.round((r.value / byCategory.max) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------- products ------------------------------ */}
      {tab === 'products' && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-ink-soft dark:text-green-200">
              {t('resultsCount', { n: catalog.length })}
            </p>
            <button type="button" onClick={openNew} className="btn-primary !py-2 text-xs">
              <Icon name="plus" size={15} />
              {t('addProduct')}
            </button>
          </div>

          <div className="card overflow-x-auto p-2 sm:p-3">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-soft dark:text-green-200">
                  <th className="px-3 py-2.5 font-semibold">{t('productName')}</th>
                  <th className="px-3 py-2.5 font-semibold">{t('category')}</th>
                  <th className="px-3 py-2.5 text-right font-semibold">{t('productPrice')}</th>
                  <th className="px-3 py-2.5 text-center font-semibold">{t('stockLabel')}</th>
                  <th className="px-3 py-2.5 text-right font-semibold">{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {catalog.map((p) => {
                  const cat = categories.find((c) => c.id === p.category)
                  return (
                    <tr key={p.id} className="border-t border-cream-100 dark:border-green-800/60">
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={productImage(p, 0)}
                            alt=""
                            className="h-9 w-9 rounded-lg border border-cream-200 dark:border-green-700"
                          />
                          <span className="line-clamp-1 font-medium">{L(p, 'name')}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-ink-soft dark:text-green-200">
                        {cat ? L(cat, 'name') : p.category}
                      </td>
                      <td className="px-3 py-2.5 text-right font-medium">{formatBDT(p.price, lang)}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span
                          className={`chip ${
                            p.stock <= 0
                              ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                              : p.stock <= COMMERCE.lowStockThreshold
                                ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300'
                                : 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200'
                          }`}
                        >
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            aria-label={t('edit')}
                            className="grid h-8 w-8 place-items-center rounded-lg bg-cream-200 text-ink-soft transition hover:bg-green-800 hover:text-cream-50 dark:bg-green-800 dark:text-green-200"
                          >
                            <Icon name="edit" size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(p)}
                            aria-label={t('delete')}
                            className="grid h-8 w-8 place-items-center rounded-lg bg-cream-200 text-ink-soft transition hover:bg-red-600 hover:text-white dark:bg-green-800 dark:text-green-200"
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* -------------------------------- orders ------------------------------- */}
      {tab === 'orders' && (
        <div className="mt-6">
          {orders.length === 0 ? (
            <p className="card p-6 text-sm text-ink-soft dark:text-green-200">{t('noOrders')}</p>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="card p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-sm font-bold text-orange-600 dark:text-orange-400">{o.id}</p>
                      <p className="mt-0.5 text-xs text-ink-mute">
                        {formatDate(o.createdAt, lang)} · {o.customer?.phone}
                      </p>
                    </div>
                    <p className="font-display text-lg font-extrabold">{formatBDT(o.totals?.total || 0, lang)}</p>
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <p className="eyebrow !mb-0">{t('items')}</p>
                      <p className="mt-1 text-sm text-ink-soft dark:text-green-200">
                        {o.items.map((it) => `${lang === 'bn' ? it.nameBn : it.name} ×${it.qty}`).join(', ')}
                      </p>
                      <p className="eyebrow mt-3 !mb-0">{t('customerInfo')}</p>
                      <p className="mt-1 text-sm">
                        {o.customer?.name} · {o.customer?.address}, {o.customer?.district}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor={`status-${o.id}`}
                        className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-green-200"
                      >
                        {t('status')}
                      </label>
                      <select
                        id={`status-${o.id}`}
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="input mt-1.5 !py-2 text-sm"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {t(`status_${s}`)}
                          </option>
                        ))}
                      </select>
                      <Link to={`/order-success/${o.id}`} className="btn-ghost mt-2 w-full !py-2 text-xs">
                        <Icon name="print" size={14} />
                        {t('invoice')}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ----------------------------- product editor -------------------------- */}
      <Modal
        open={Boolean(form)}
        onClose={closeForm}
        title={editing ? t('edit') : t('addProduct')}
        size="lg"
      >
        {form && (
          <form onSubmit={saveProduct} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="p-name">
                  {t('productName')} (EN) <span className="text-orange-500">*</span>
                </label>
                <input id="p-name" value={form.name} onChange={setField('name')} className="input" />
              </div>
              <div>
                <label className="label" htmlFor="p-namebn">
                  {t('productName')} (বাংলা)
                </label>
                <input id="p-namebn" value={form.nameBn} onChange={setField('nameBn')} className="input" />
              </div>
              <div>
                <label className="label" htmlFor="p-price">
                  {t('productPrice')}
                </label>
                <input
                  id="p-price"
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={setField('price')}
                  className="input"
                />
              </div>
              <div>
                <label className="label" htmlFor="p-old">
                  {lang === 'bn' ? 'আগের দাম' : 'Old price'}
                </label>
                <input
                  id="p-old"
                  type="number"
                  min="0"
                  value={form.oldPrice}
                  onChange={setField('oldPrice')}
                  className="input"
                />
              </div>
              <div>
                <label className="label" htmlFor="p-stock">
                  {t('stockLabel')}
                </label>
                <input
                  id="p-stock"
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={setField('stock')}
                  className="input"
                />
              </div>
              <div>
                <label className="label" htmlFor="p-cat">
                  {t('category')}
                </label>
                <select id="p-cat" value={form.category} onChange={setField('category')} className="input">
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {L(c, 'name')}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="p-badge">
                  {lang === 'bn' ? 'ব্যাজ' : 'Badge'}
                </label>
                <select id="p-badge" value={form.badge} onChange={setField('badge')} className="input">
                  {BADGES.map((b) => (
                    <option key={b || 'none'} value={b}>
                      {b || (lang === 'bn' ? 'কোনোটিই না' : 'None')}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="p-origin">
                  {t('origin')}
                </label>
                <input id="p-origin" value={form.origin} onChange={setField('origin')} className="input" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={closeForm} className="btn-ghost">
                {t('close')}
              </button>
              <button type="submit" className="btn-primary">
                <Icon name="check" size={16} />
                {t('saveChanges')}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}

/** Small KPI card for the dashboard. */
function StatCard({ icon, label, value, tone = 'green' }) {
  const tones = {
    green: 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200',
    orange: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-300',
  }
  return (
    <div className="card flex items-center gap-4 p-4">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
        <Icon name={icon} size={22} />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-green-200">
          {label}
        </p>
        <p className="mt-0.5 truncate font-display text-xl font-extrabold">{value}</p>
      </div>
    </div>
  )
}
