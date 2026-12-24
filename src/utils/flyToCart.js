/**
 * Fly-to-cart helper.
 *
 * Instead of threading refs through the tree, we broadcast a browser event with
 * the origin coordinates. <FlyToCartLayer /> listens and animates a small image
 * to the header cart icon (element id="cart-anchor").
 */

export const FLY_EVENT = 'nbd:fly-to-cart'

export function triggerFlyToCart(event, image) {
  if (!event) return
  let x
  let y

  // Accept a DOM event or a plain element
  if (typeof event.clientX === 'number' && (event.clientX || event.clientY)) {
    x = event.clientX
    y = event.clientY
  } else {
    const el = event.currentTarget || event.target || event
    if (el && typeof el.getBoundingClientRect === 'function') {
      const r = el.getBoundingClientRect()
      x = r.left + r.width / 2
      y = r.top + r.height / 2
    }
  }

  if (typeof x !== 'number' || typeof y !== 'number') return

  window.dispatchEvent(
    new CustomEvent(FLY_EVENT, { detail: { x, y, image } }),
  )
}
