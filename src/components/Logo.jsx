import { images } from '../data/site.js'

// Shows images.logo from src/data/site.js, or this placeholder star if it is empty.
export default function Logo() {
  if (images.logo) return <img src={images.logo} alt="" />
  return (
    <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="var(--accent)" />
      <path d="M24 8l4.7 10.2 11.1 1.3-8.200 7.600 2.200 11L24 32.600 14.200 38.100l2.200-11-8.200-7.600 11.100-1.300z" fill="var(--main)" />
    </svg>
  )
}
