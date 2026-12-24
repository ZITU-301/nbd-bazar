/**
 * Icon — one tiny, dependency-free line-icon set for the whole app.
 * All icons share a 24×24 viewBox and inherit `currentColor`.
 * Add a new icon by adding a key to PATHS below.
 */
const PATHS = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" /><path d="M9.5 21v-6h5v6" /></>,
  store: <><path d="M3.5 9.5 5 4h14l1.5 5.5" /><path d="M4 9.5V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5" /><path d="M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></>,
  cart: <><path d="M3 4h2.2l2 11.2A2 2 0 0 0 9.2 17h8.3a2 2 0 0 0 2-1.6L21 8H6" /><circle cx="9.5" cy="20" r="1.4" /><circle cx="17.5" cy="20" r="1.4" /></>,
  heart: <path d="M12 20s-7.2-4.4-7.2-9.4A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.2 3.2C19.2 15.6 12 20 12 20Z" />,
  scale: <><path d="M12 4v16" /><path d="M7 8h10" /><path d="M7.5 8 4 15h7L7.5 8Z" /><path d="M16.5 8 13 15h7l-3.5-7Z" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  close: <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" /></>,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5Z" />,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17" /><path d="M12 3.5c2.3 2.4 3.4 5.4 3.4 8.5S14.3 18.1 12 20.5c-2.3-2.4-3.4-5.4-3.4-8.5S9.7 5.9 12 3.5Z" /></>,
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  arrowRight: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
  arrowUp: <><path d="M12 20V5" /><path d="m6 11 6-6 6 6" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: <path d="M5 12h14" />,
  trash: <><path d="M4 7h16" /><path d="M9 7V4.5h6V7" /><path d="M6.5 7l1 12.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1L17.5 7" /><path d="M10.5 11v6M13.5 11v6" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></>,
  star: <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.6Z" />,
  truck: <><path d="M2.5 6.5h10V17h-10z" /><path d="M12.5 9.5h4l3 3.2V17h-7z" /><circle cx="6.5" cy="18.5" r="1.6" /><circle cx="16.5" cy="18.5" r="1.6" /></>,
  shield: <><path d="M12 3.5 19 6v5.5c0 4-3 7.2-7 9-4-1.8-7-5-7-9V6l7-2.5Z" /><path d="m9 12 2 2 4-4" /></>,
  leaf: <><path d="M20 4c-8 0-14 3.6-14 10a5.8 5.8 0 0 0 1.4 4C9 15 12.6 12.6 17 12" /><path d="M5 20c1.4-3.3 4.2-6.1 7.5-7.5" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />,
  mail: <><path d="M3.5 6h17v12h-17z" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" /><circle cx="12" cy="10" r="2.4" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  filter: <><path d="M4 6h16" /><path d="M7 12h10" /><path d="M10 18h4" /></>,
  arrowUpDown: <><path d="M8 4v16" /><path d="m4.5 7.5 3.5-3.5 3.5 3.5" /><path d="M16 20V4" /><path d="m12.5 16.5 3.5 3.5 3.5-3.5" /></>,
  share: <><circle cx="6" cy="12" r="2.4" /><circle cx="17.5" cy="6.5" r="2.4" /><circle cx="17.5" cy="17.5" r="2.4" /><path d="m8.2 11 7-3.4M8.2 13l7 3.4" /></>,
  print: <><path d="M7 9V4h10v5" /><path d="M5 9h14a1 1 0 0 1 1 1v6h-3v3H7v-3H4v-6a1 1 0 0 1 1-1Z" /></>,
  package: <><path d="m12 3.5 8 4v9l-8 4-8-4v-9l8-4Z" /><path d="m4 7.5 8 4 8-4" /><path d="M12 11.5V20.5" /></>,
  box: <><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" /><path d="M4 7.5 12 12l8-4.5" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  dashboard: <><path d="M4 13a8 8 0 0 1 16 0" /><path d="M12 13l4-3" /><path d="M4 13v4h16v-4" /></>,
  tag: <><path d="M4 4h7l9 9-7 7-9-9V4Z" /><circle cx="8.5" cy="8.5" r="1.4" /></>,
  users: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5" /><path d="M16 5.5a3.2 3.2 0 0 1 0 6.2" /><path d="M17.5 20c0-2.2-.7-3.9-1.8-5" /></>,
  edit: <><path d="M5 19h3l9.5-9.5-3-3L5 16v3Z" /><path d="m15 5 3 3" /></>,
  alert: <><path d="M12 4 3 19h18L12 4Z" /><path d="M12 10v4" /><circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none" /></>,
  sparkles: <><path d="m12 4 1.4 3.6L17 9l-3.6 1.4L12 14l-1.4-3.6L7 9l3.6-1.4L12 4Z" /><path d="M18.5 14.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" /></>,
  user: <><circle cx="12" cy="8.5" r="3.4" /><path d="M5 20c0-3.4 3-6 7-6s7 2.6 7 6" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  facebook: <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5H16.8V4.1A21 21 0 0 0 14.8 4c-2.3 0-3.8 1.4-3.8 3.9V10H8.3v3H11v8h2.5Z" />,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" stroke="none" /></>,
  whatsapp: <><path d="M20 12a8 8 0 1 1-15.2-3.4L4 20l5.5-1.5A8 8 0 0 0 20 12Z" /><path d="M9 9.2c.3 1.8 2 4 4 4.5.7.2 1.3-.5 1.6-1.1l-1.5-.9-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-.9-1.5c-.6.3-1.2.9-1 1.2Z" /></>,
  youtube: <><rect x="3.5" y="6" width="17" height="12" rx="3.5" /><path d="m11 9.8 4 2.2-4 2.2V9.8Z" /></>,
  refresh: <><path d="M20 11a8 8 0 1 0-1.6 5" /><path d="M20 4.5V11h-6" /></>,
  zoomIn: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /><path d="M11 8.5v5M8.5 11h5" /></>,
  copy: <><rect x="9" y="9" width="10" height="10" rx="2" /><path d="M15 9V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /></>,
  list: <><path d="M8 7h12M8 12h12M8 17h12" /><circle cx="4.5" cy="7" r="1.1" fill="currentColor" stroke="none" /><circle cx="4.5" cy="12" r="1.1" fill="currentColor" stroke="none" /><circle cx="4.5" cy="17" r="1.1" fill="currentColor" stroke="none" /></>,
}

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.8, ...rest }) {
  const path = PATHS[name]
  if (!path) return null
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {path}
    </svg>
  )
}
