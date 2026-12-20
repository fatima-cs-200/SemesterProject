import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/outfit-builder', label: 'Outfit Builder' },
]

const linkClass = ({ isActive }) =>
  `text-sm tracking-wide transition-colors ${
    isActive ? 'text-accent' : 'text-ink/70 hover:text-ink'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  // Account links: different for guests and logged-in users
  const accountLinks = loading ? null : user ? (
    <>
      <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>
        Hi, {user.name.split(' ')[0]}
      </NavLink>
      <button type="button" onClick={handleLogout} className="text-sm tracking-wide text-ink/70 hover:text-ink">
        Log out
      </button>
    </>
  ) : (
    <>
      <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>
        Sign in
      </NavLink>
      <Link
        to="/register"
        onClick={() => setOpen(false)}
        className="rounded-sm bg-ink px-4 py-2 text-sm tracking-wide text-paper transition-colors hover:bg-accent-dark"
      >
        Join
      </Link>
    </>
  )

  return (
    <header className="sticky top-0 z-30 border-b border-stone-line bg-paper/90 backdrop-blur">
      <div className="bg-ink px-4 py-1.5 text-center text-xs tracking-widest text-paper/90">
        AI-POWERED SMART COORDINATION
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="font-serif text-2xl font-semibold tracking-wide">
          STYLE<span className="text-accent">SYNC</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">{accountLinks}</div>

        <button
          type="button"
          className="rounded border border-stone-line px-3 py-1.5 text-sm md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col items-start gap-4 border-t border-stone-line px-4 py-4 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          {accountLinks}
        </nav>
      )}
    </header>
  )
}
