import Artwork from '../components/Artwork.jsx'
import HeroCarousel from '../components/HeroCarousel.jsx'
import { useMemo, useState } from 'react'

// Generated IT/tech hero slides (served directly from file system via Vite "/@fs/" path).
// If you later want `npm run build` to include them, we can copy these files into `src/assets`.
const heroSlides = [
  '/src/assets/it.png',
  '/src/assets/nasa.png',
  '/src/assets/hk.png',
   '/src/assets/mt.png',
   '/src/assets/ot.png',
]

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <div className="text-[var(--brand-700)] font-semibold text-sm">{eyebrow}</div>}
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-gray-900">{title}</h2>
      {subtitle && <p className="mt-3 text-gray-600 text-sm md:text-base">{subtitle}</p>}
    </div>
  )
}

function ServiceCard({ idx, title, desc }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 hover:shadow-sm transition">
      <div className="flex items-start justify-between">
        <div className="text-[var(--brand-700)] font-bold">{String(idx).padStart(2, '0')}</div>
        <div className="h-10 w-10 rounded-xl bg-[var(--brand-50)] border border-[var(--brand-100)] flex items-center justify-center text-[var(--brand-700)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 14c2.5 0 4-5 7-5s4.5 6 9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M4 20h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          </svg>
        </div>
      </div>
      <div className="mt-4 text-lg font-semibold text-gray-900">{title}</div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6">
      <div className="text-3xl font-semibold text-gray-900">{value}</div>
      <div className="mt-1 text-sm text-gray-600">{label}</div>
    </div>
  )
}

function Testimonial({ name, role, quote, variant }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl overflow-hidden border border-black/5 bg-[var(--brand-50)] flex items-center justify-center">
          <span className="text-[var(--brand-700)] font-bold">{initials}</span>
        </div>
        <div>
          <div className="font-semibold text-gray-900">{name}</div>
          <div className="text-sm text-gray-600">{role}</div>
        </div>
      </div>
      <div className="mt-4 text-sm text-gray-600 leading-relaxed">“{quote}”</div>
      <div className="mt-5">
        <Artwork variant={variant} className="w-full h-24 opacity-80" />
      </div>
    </div>
  )
}

export default function Home() {
  const [contact, setContact] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const services = useMemo(
    () => [
      { idx: 1, title: 'Mobile application', desc: 'Fast, modern app experiences designed for growth.' },
      { idx: 2, title: 'Digital marketing', desc: 'Campaigns that improve reach, engagement, and conversions.' },
      { idx: 3, title: 'Graphic Designing', desc: 'Brand-consistent visuals that look professional everywhere.' },
      { idx: 4, title: 'Website development', desc: 'Responsive websites with performance and SEO in mind.' },
      { idx: 5, title: 'Social Media marketing', desc: 'Content strategy and management to keep your brand active.' },
    ],
    []
  )

  const portfolio = useMemo(
    () => [
      { title: 'Poster Design', tag: 'Design', variant: 1 },
      { title: 'Logo Design', tag: 'Brand', variant: 2 },
      { title: 'Social Media Post Design', tag: 'Social', variant: 3 },
      { title: 'Packaging Design', tag: 'Packaging', variant: 4 },
      { title: 'Website Design', tag: 'Web', variant: 5 },
      { title: 'Logo + Identity Kit', tag: 'Brand', variant: 6 },
    ],
    []
  )

  function submitContact(e) {
    e.preventDefault()
    if (!contact.name.trim() || !contact.email.trim() || !contact.message.trim()) return
    setStatus('sent')
    setTimeout(() => {
      setContact({ name: '', email: '', message: '' })
      setStatus('idle')
    }, 2500)
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div data-aos="fade-right" data-aos-duration="900">
              <div
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-50)] border border-[var(--brand-100)] px-4 py-2 text-sm text-[var(--brand-800)]"
                data-aos="fade-up"
                data-aos-delay="80"
              >
                <span className="font-semibold">Creative Talent</span>
                <span className="text-gray-600">Here</span>
              </div>

              <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-gray-900 leading-tight" data-aos="fade-up" data-aos-delay="140">
                Designs That Speak
              </h1>
              <p className="mt-4 text-gray-600 text-sm md:text-base" data-aos="fade-up" data-aos-delay="200">
                We go beyond aesthetics and focus on strategic branding that aligns with your business goals.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3" data-aos="fade-up" data-aos-delay="260">
                <button className="h-11 px-5 rounded-xl bg-[var(--brand-600)] text-white font-medium hover:bg-[var(--brand-700)] transition">
                  Discover More
                </button>
                <button className="h-11 px-5 rounded-xl border border-black/10 bg-white font-medium hover:bg-[var(--brand-50)] transition text-gray-900">
                  Sharpen Your Brand
                </button>
              </div>

              <div className="mt-8 grid sm:grid-cols-3 gap-3" data-aos="fade-up" data-aos-delay="320">
                {[
                  { k: 'Brand-first', v: 'Strategy' },
                  { k: 'Modern', v: 'Design' },
                  { k: 'Timeless', v: 'Results' },
                ].map((x, i) => (
                  <div key={i} className="rounded-2xl border border-black/5 bg-white p-4" data-aos="zoom-in" data-aos-delay={420 + i * 80}>
                    <div className="text-sm font-semibold text-gray-900">{x.k}</div>
                    <div className="text-xs text-gray-600 mt-1">{x.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative" data-aos="fade-left" data-aos-duration="900" data-aos-delay="120">
              <div className="absolute -inset-6 bg-gradient-to-tr from-[#d3b0ff]/40 to-transparent rounded-[40px] blur-2xl" />
              <div
                className="relative rounded-[34px] border border-black/5 bg-white shadow-sm overflow-hidden"
                data-aos="flip-left"
                data-aos-delay="180"
              >
                <HeroCarousel images={heroSlides} intervalMs={4200} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div data-aos="fade-up">
            <SectionHeader
              eyebrow="Our Services"
              title="We Shape the Perfect solution"
              subtitle="Mobile application, digital marketing, graphic designing, website development, and social media marketing."
            />
          </div>
          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {services.map((s) => (
              <div key={s.idx} data-aos="zoom-in" data-aos-delay={s.idx * 90}>
                <ServiceCard idx={s.idx} title={s.title} desc={s.desc} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats + Intro */}
      <section>
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5" data-aos="fade-up">
              <SectionHeader
                eyebrow="15 Years of Working Experience"
                title="A leading web & software company"
                subtitle="Strong brands are the foundation of every successful business."
              />
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                {[
                  'Brands need to step outside the sea of sameness',
                  'Agencies need to adapt to push brands forward',
                  'Creating new ways of working and working relationships',
                ].map((t, i) => (
                  <li key={i} className="flex gap-3" data-aos="fade-up" data-aos-delay={120 + i * 90}>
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

            <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="120">
              <div className="grid sm:grid-cols-2 gap-5">
                <div data-aos="zoom-in" data-aos-delay="160">
                  <StatCard label="Projects Completed" value="25 +" />
                </div>
                <div data-aos="zoom-in" data-aos-delay="220">
                  <StatCard label="Active Clients" value="15 +" />
                </div>
                <div data-aos="zoom-in" data-aos-delay="280">
                  <StatCard label="Satisfied Clients" value="21 +" />
                </div>
                <div data-aos="zoom-in" data-aos-delay="340">
                  <StatCard label="Expert Teams" value="15" />
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-black/5 bg-gradient-to-r from-[#f5edff] to-white p-6" data-aos="fade-right" data-aos-delay="240">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm text-gray-500">How Can The Big Branding Help Your business to grow</div>
                    <div className="mt-1 text-lg font-semibold text-gray-900">
                      A tailored solution for every unique brand.
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <Artwork variant={2} className="w-44 h-32 opacity-90" />
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">
                  Every business is unique, and so are our solutions. We help you establish a unique and powerful
                  identity that resonates with your target audience.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div data-aos="fade-up">
            <SectionHeader
              eyebrow="Recent Projects"
              title="Work showcase"
              subtitle="Poster Design, Logo Design, Social Media Post Design, Packaging Design, Website Design."
            />
          </div>

          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {portfolio.map((p, i) => (
              <div
                key={p.title + i}
                className="group rounded-3xl border border-black/5 bg-white overflow-hidden hover:shadow-sm transition"
                data-aos="zoom-in"
                data-aos-delay={i * 90}
              >
                <div className="relative h-44 bg-gradient-to-br from-[#f5edff] to-white">
                  <div className="absolute inset-0 p-4">
                    <Artwork variant={p.variant} className="w-full h-full opacity-90" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-[var(--brand-700)] font-semibold">{p.tag}</div>
                  <div className="mt-1 text-gray-900 font-semibold group-hover:text-[var(--brand-700)] transition">{p.title}</div>
                  <div className="mt-3 text-sm text-gray-600">Discover more about our creative approach.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5" data-aos="fade-up">
              <SectionHeader
                eyebrow="Why choose us"
                title="Why Choose The Big Branding?"
                subtitle="We combine years of experience with cutting-edge design and marketing strategies."
              />
              <ul className="mt-6 space-y-3">
                {['Tailored Solutions', 'Comprehensive Services', 'Client-Centric Approach', 'Proven Results'].map((x) => (
                  <li key={x} className="flex gap-3 text-sm text-gray-600" data-aos="fade-up">
                    <span className="mt-1 h-5 w-5 rounded-lg bg-[var(--brand-50)] border border-[var(--brand-100)] flex items-center justify-center text-[var(--brand-700)]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="120">
              <div className="rounded-3xl border border-black/5 bg-white p-7" data-aos="fade-right">
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <div className="text-sm text-gray-500">DIGITAL MARKETING</div>
                    <div className="mt-1 text-4xl font-semibold text-gray-900">99%</div>
                  </div>
                  <div className="hidden md:block">
                    <Artwork variant={1} className="w-64 h-40 opacity-90" />
                  </div>
                </div>
                <div className="mt-5">
                  <div className="h-3 rounded-full bg-black/5 overflow-hidden">
                    <div className="h-full w-0 bg-gradient-to-r from-[#7f2aff] to-[#6a19e6]" />
                  </div>
                  <div className="mt-2 text-sm text-gray-600">Your brand growth plan, designed with clarity.</div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="mt-5 rounded-3xl border border-black/5 bg-gradient-to-r from-[var(--brand-50)] to-white p-7" data-aos="fade-left" data-aos-delay="180">
                <div className="text-lg font-semibold text-gray-900">Let’s get started</div>
                <div className="mt-1 text-sm text-gray-600">Tell us what you need and we will schedule a consultation.</div>

                <form onSubmit={submitContact} className="mt-5 grid sm:grid-cols-2 gap-3">
                  <input
                    className="h-11 rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)] sm:col-span-1"
                    placeholder="Your Name"
                    value={contact.name}
                    onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                  />
                  <input
                    className="h-11 rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)] sm:col-span-1"
                    placeholder="Email"
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                  />
                  <textarea
                    className="sm:col-span-2 min-h-[96px] rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                    placeholder="Message"
                    value={contact.message}
                    onChange={(e) => setContact((c) => ({ ...c, message: e.target.value }))}
                  />
                  <button
                    type="submit"
                    className="h-11 sm:col-span-2 rounded-xl bg-[var(--brand-600)] text-white font-medium hover:bg-[var(--brand-700)] transition"
                  >
                    {status === 'sent' ? 'Submitted!' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div data-aos="fade-up">
            <SectionHeader
              eyebrow="Our customer feedbacks"
              title="What they’re saying"
              subtitle="Professional, creative, and result-focused branding partners."
            />
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            <div data-aos="zoom-in" data-aos-delay="120">
              <Testimonial
                variant={1}
                name="Avi Verma"
                role="CEO & Founder Weekly Newspaper"
                quote="The Big Branding Media is incredible! Their creative strategies boosted our social media presence and increased engagement."
              />
            </div>
            <div data-aos="zoom-in" data-aos-delay="220">
              <Testimonial
                variant={2}
                name="Rajesh Ansal"
                role="CEO & Founder Monthly Magazine"
                quote="Absolutely love working with The Big Branding Media! Their content is creative, their strategies are effective, and they deliver results."
              />
            </div>
            <div data-aos="zoom-in" data-aos-delay="320">
              <Testimonial
                variant={3}
                name="Sunita Verma"
                role="Editor New Zealand Magazine"
                quote="The Big Branding Media transformed our digital marketing. Amazing creatives, expert research, and seamless management."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

