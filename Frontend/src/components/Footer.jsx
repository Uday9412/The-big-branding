import { useState } from 'react'
import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/services', label: 'Our Services' },
  { to: '/about', label: 'Meet Our Team' },
  { to: '/portfolio', label: 'Our Portfolio' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/news', label: 'News' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/terms-conditions', label: 'Terms & Conditions' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/faqs', label: 'Help' },
]

function SocialIcon({ kind }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }
  switch (kind) {
    case 'facebook':
      return (
        <svg {...common}>
          <path
            d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v3H7v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'twitter':
      return (
        <svg {...common}>
          <path
            d="M18.9 7.3c0 .1 0 .3-.1.4-.3 6-4.7 10.3-10.7 10.3-2.1 0-4-.6-5.6-1.6 2 .2 3.9-.4 5.4-1.6-1.6 0-2.9-1-3.4-2.4.5.1 1 .1 1.5-.1-1.7-.3-2.9-1.9-2.8-3.6.5.3 1.1.5 1.8.6-1.6-1.1-2-3.3-.9-5 1.9 2.3 4.7 3.7 7.8 3.9-.5-2 1-3.8 2.9-3.8.9 0 1.8.4 2.4 1.1.7-.1 1.4-.4 2-.7-.2.7-.7 1.3-1.3 1.7.6-.1 1.2-.2 1.7-.5-.4.6-.9 1.1-1.5 1.5Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <path
            d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Z"
            fill="currentColor"
          />
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" fill="currentColor" />
          <path d="M17.5 6.2a1.2 1.2 0 1 0-2.4 0 1.2 1.2 0 0 0 2.4 0Z" fill="currentColor" />
        </svg>
      )
    case 'threads':
      return (
        <svg {...common}>
          <path
            d="M12 2c5.5 0 10 4.5 10 10 0 5.6-4.4 10-10 10-5.5 0-10-4.4-10-10C2 6.5 6.5 2 12 2Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M7.5 15.5c2.2 1.7 6.8 1.3 8.6-1.1 1.6-2.2.7-5.8-2.2-6.6-2.1-.6-4.4.2-5.5 1.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  function submit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('done')
    setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <footer className="bg-blue-100 border-t border-black/5">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-1">
            <div className="text-[var(--brand-700)] font-semibold">The Big Branding Media</div>
            <p className="mt-3 text-sm text-gray-600">
              Full-service branding agency specializing in impactful brand identities, marketing strategies, and digital
              solutions.
            </p>
            <div className="mt-5 text-sm text-gray-700">
              <div className="font-medium">+ 91 92611 08356</div>
              <div>info@thebigbranding.com</div>
            </div>
            <div className="mt-5 flex items-center gap-3 text-gray-600">
              {[
                ['facebook', 'facebook'],
                ['twitter', 'twitter'],
                ['instagram', 'instagram'],
                ['threads', 'threads'],
              ].map(([kind, label]) => (
                <a
                  key={kind}
                  href="#"
                  aria-label={label}
                  className="h-10 w-10 rounded-xl border border-black/10 inline-flex items-center justify-center hover:bg-[var(--brand-50)]"
                >
                  <SocialIcon kind={kind} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            <div>
              <div className="font-semibold text-gray-900">Links</div>
              <div className="mt-3 flex flex-col gap-2 text-sm text-gray-700">
                {footerLinks.map((l) => (
                  <Link key={l.to + l.label} to={l.to} className="hover:text-gray-900">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="font-semibold text-gray-900">Newsletter</div>
              <div className="mt-3 text-sm text-gray-600">Signup for news and special offers!</div>
              <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
                <label className="sr-only" htmlFor="footerEmail">
                  Email
                </label>
                <input
                  id="footerEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="h-11 rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                />
                <button
                  type="submit"
                  className="h-11 rounded-xl bg-[var(--brand-600)] text-white font-medium hover:bg-[var(--brand-700)] transition"
                >
                  {status === 'done' ? 'Subscribed' : 'Subscribe'}
                </button>
                {status === 'done' && <div className="text-xs text-gray-600">Thank you! You joined our subscriber list.</div>}
              </form>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-black/5 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-sm text-gray-600">
          <div>© 2025 All Rights Reserved. The Big Branding Media</div>
          <div className="flex gap-4">
            <Link className="hover:text-gray-900" to="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="hover:text-gray-900" to="/terms-conditions">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

