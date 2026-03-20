import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
  { to: '/news', label: 'News' },
  { to: '/faqs', label: 'FAQs' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 bg-blue-100 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-500)] text-white font-bold">
              BB
            </span>
            <div className="leading-tight">
              <div className="font-semibold text-gray-900">The Big Branding</div>
              <div className="text-xs text-gray-500">Designs That Speak</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-6 text-sm">
              {navItems.map((item) => {
                const active = item.to === location.pathname
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={active ? 'text-[var(--brand-700)] font-medium' : 'text-gray-700 hover:text-gray-900'}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <div className="text-sm text-gray-700">
              <span className="text-gray-500">Call Anytime:</span> <span className="font-medium">+91 92611 08356</span>
            </div>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-black/10 h-10 w-10"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/5">
          <div className="max-w-6xl mx-auto px-4 py-3">
            <nav className="flex flex-col gap-2 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    item.to === location.pathname
                      ? 'text-[var(--brand-700)] font-medium py-1'
                      : 'text-gray-700 py-1'
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 text-sm text-gray-700">
                <span className="text-gray-500">Call Anytime:</span> <span className="font-medium">+91 92611 08356</span>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

