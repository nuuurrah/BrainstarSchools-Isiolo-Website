import { Link } from 'react-router-dom'
import { school } from '../data/site.js'
import { links } from './Header.jsx'

export default function Footer() {
  return (
    <footer className="band">
      <div>
        <strong>{school.name}, {school.town}</strong>
        <p>{school.address}</p>
      </div>
      <nav aria-label="Footer">
        {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      </nav>
      <div>
        <p>{school.phone}<br />{school.email}</p>
        <p>© {new Date().getFullYear()} {school.name}</p>
      </div>
    </footer>
  )
}
