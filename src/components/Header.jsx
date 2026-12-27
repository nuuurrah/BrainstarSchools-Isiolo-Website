import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { school } from '../data/site.js'
import Logo from './Logo.jsx'

export const links = [
  ['/about', 'About'],
  ['/academics', 'Academics'],
  ['/school-life', 'School life'],
  ['/admissions', 'Admissions'],
  ['/news', 'News'],
  ['/contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="top">
      <Link to="/" className="brand">
        <Logo />
        <span>{school.name}<small>{school.town}</small></span>
      </Link>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to}>{label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
