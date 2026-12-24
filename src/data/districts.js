/**
 * All 64 districts of Bangladesh.
 * `zone: 'inside'` only for Dhaka city (cheaper delivery), everything else is 'outside'.
 * Grouped loosely by division so the dropdown stays usable.
 */

export const DISTRICTS = [
  // Dhaka division
  { name: 'Dhaka', zone: 'inside' },
  { name: 'Gazipur', zone: 'outside' },
  { name: 'Kishoreganj', zone: 'outside' },
  { name: 'Manikganj', zone: 'outside' },
  { name: 'Munshiganj', zone: 'outside' },
  { name: 'Narayanganj', zone: 'outside' },
  { name: 'Narsingdi', zone: 'outside' },
  { name: 'Tangail', zone: 'outside' },
  { name: 'Faridpur', zone: 'outside' },
  { name: 'Gopalganj', zone: 'outside' },
  { name: 'Madaripur', zone: 'outside' },
  { name: 'Rajbari', zone: 'outside' },
  { name: 'Shariatpur', zone: 'outside' },
  // Chattogram division
  { name: 'Chattogram', zone: 'outside' },
  { name: 'Cox’s Bazar', zone: 'outside' },
  { name: 'Cumilla', zone: 'outside' },
  { name: 'Brahmanbaria', zone: 'outside' },
  { name: 'Chandpur', zone: 'outside' },
  { name: 'Feni', zone: 'outside' },
  { name: 'Lakshmipur', zone: 'outside' },
  { name: 'Noakhali', zone: 'outside' },
  { name: 'Rangamati', zone: 'outside' },
  { name: 'Bandarban', zone: 'outside' },
  { name: 'Khagrachhari', zone: 'outside' },
  // Rajshahi division
  { name: 'Rajshahi', zone: 'outside' },
  { name: 'Bogura', zone: 'outside' },
  { name: 'Joypurhat', zone: 'outside' },
  { name: 'Naogaon', zone: 'outside' },
  { name: 'Natore', zone: 'outside' },
  { name: 'Chapainawabganj', zone: 'outside' },
  { name: 'Pabna', zone: 'outside' },
  { name: 'Sirajganj', zone: 'outside' },
  // Khulna division
  { name: 'Khulna', zone: 'outside' },
  { name: 'Bagerhat', zone: 'outside' },
  { name: 'Chuadanga', zone: 'outside' },
  { name: 'Jashore', zone: 'outside' },
  { name: 'Jhenaidah', zone: 'outside' },
  { name: 'Kushtia', zone: 'outside' },
  { name: 'Magura', zone: 'outside' },
  { name: 'Meherpur', zone: 'outside' },
  { name: 'Narail', zone: 'outside' },
  { name: 'Satkhira', zone: 'outside' },
  // Barishal division
  { name: 'Barishal', zone: 'outside' },
  { name: 'Barguna', zone: 'outside' },
  { name: 'Bhola', zone: 'outside' },
  { name: 'Jhalokati', zone: 'outside' },
  { name: 'Patuakhali', zone: 'outside' },
  { name: 'Pirojpur', zone: 'outside' },
  // Sylhet division
  { name: 'Sylhet', zone: 'outside' },
  { name: 'Habiganj', zone: 'outside' },
  { name: 'Moulvibazar', zone: 'outside' },
  { name: 'Sunamganj', zone: 'outside' },
  // Rangpur division
  { name: 'Rangpur', zone: 'outside' },
  { name: 'Dinajpur', zone: 'outside' },
  { name: 'Gaibandha', zone: 'outside' },
  { name: 'Kurigram', zone: 'outside' },
  { name: 'Lalmonirhat', zone: 'outside' },
  { name: 'Nilphamari', zone: 'outside' },
  { name: 'Panchagarh', zone: 'outside' },
  { name: 'Thakurgaon', zone: 'outside' },
  // Mymensingh division
  { name: 'Mymensingh', zone: 'outside' },
  { name: 'Jamalpur', zone: 'outside' },
  { name: 'Netrokona', zone: 'outside' },
  { name: 'Sherpur', zone: 'outside' },
]

/** Districts inside the Dhaka delivery zone get the cheaper rate. */
export function districtZone(name) {
  const found = DISTRICTS.find((d) => d.name === name)
  return found ? found.zone : 'outside'
}
