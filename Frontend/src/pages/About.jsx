import PageShell from './PageShell.jsx'
import Artwork from '../components/Artwork.jsx'

export default function About() {
  return (
    <PageShell title="Meet Our Team">
      <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <p className="text-sm text-gray-600 leading-relaxed">
            At The Big Branding, we believe that a strong brand is the foundation of every successful business. Our
            mission is to help businesses of all sizes establish a unique and powerful identity that resonates with
            their target audience.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-gray-600">
            {[
              'Strategic branding aligned with business goals',
              'Fresh, modern, and timeless design approaches',
              'Client-centric collaboration and delivery',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 h-5 w-5 rounded-lg bg-[var(--brand-50)] border border-[var(--brand-100)] flex items-center justify-center text-[var(--brand-700)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-black/5 bg-white p-6">
            <Artwork variant={3} className="w-full h-56" />
            <div className="mt-4 text-sm text-gray-600">
              Expert teams with 15+ years of experience delivering quality results.
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

