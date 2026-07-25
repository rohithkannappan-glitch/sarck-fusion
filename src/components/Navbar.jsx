import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/order', label: 'Order' },
  { to: '/blog', label: 'Blog' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/knowledge-hub', label: 'Knowledge Hub' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-6'
      }`}
    >
      <nav className="flex items-center justify-between px-6 md:px-12 lg:px-20">
        <NavLink to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <span className="w-11 h-11 rounded-full bg-mist p-1 flex items-center justify-center shadow-md overflow-hidden shrink-0">
            <img src="/logo.jpg" alt="Sarck Fusion Private Limited" className="w-full h-full object-contain rounded-full" />
          </span>
          <span className="font-display text-xl tracking-wide text-mist hidden sm:inline">
            Sarck <span className="text-gold italic">Fusion</span>
          </span>
        </NavLink>

        <div className="hidden xl:flex items-center gap-6">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm tracking-wide whitespace-nowrap transition-colors ${
                  isActive ? 'text-gold' : 'text-mist/80 hover:text-gold'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn-primary !py-2.5 !px-5 text-sm whitespace-nowrap">
            Get in Touch
          </NavLink>
        </div>

        <button
          className="xl:hidden text-mist w-10 h-10 flex items-center justify-center"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-px bg-mist transition-transform ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`h-px bg-mist transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-px bg-mist transition-transform ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="xl:hidden glass mx-4 mt-4 rounded-2xl p-6 flex flex-col gap-5">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-base ${isActive ? 'text-gold' : 'text-mist/85'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
