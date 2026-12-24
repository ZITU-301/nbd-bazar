/**
 * Site-wide configuration.
 * Change these values to re-brand the store quickly.
 */

export const SITE = {
  name: 'NBD Bazar',
  nameBn: 'এনবিডি বাজার',
  tagline: 'Bangladesh’s warm little bazar',
  taglineBn: 'বাংলাদেশের উষ্ণ ছোট্ট বাজার',
  email: 'hello@nbdbazar.com.bd',
  phone: '+880 1700 000 000',
  phoneDisplay: '01700 000 000',
  address: 'Level 3, Uttara Sector 7, Dhaka 1230, Bangladesh',
  addressBn: 'লেভেল ৩, উত্তরা সেক্টর ৭, ঢাকা ১২৩০, বাংলাদেশ',
  hours: 'Sat–Thu, 10:00 – 20:00',
  hoursBn: 'শনি–বৃহস্পতি, সকাল ১০টা – রাত ৮টা',
}

/** Commerce rules. */
export const COMMERCE = {
  currency: '৳',
  deliveryInsideDhaka: 60,
  deliveryOutsideDhaka: 120,
  freeDeliveryOver: 3000,
  /** Demo coupon: 10% off. */
  couponCode: 'NBD10',
  couponPercent: 10,
  maxCompare: 4,
  recentLimit: 8,
  lowStockThreshold: 8,
}

/** Free stock photography is not used — all imagery is generated SVG (see utils/productArt.js). */
export const PAYMENT_METHODS = [
  { id: 'cod', labelKey: 'cod', textKey: 'codText', demo: false },
  { id: 'bkash', label: 'bKash', demo: true },
  { id: 'nagad', label: 'Nagad', demo: true },
]
