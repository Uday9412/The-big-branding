import { useState } from 'react'
import PageShell from './PageShell.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle')

  function submit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setStatus('sent')
    setTimeout(() => {
      setForm({ name: '', email: '', phone: '', message: '' })
      setStatus('idle')
    }, 2500)
  }

  return (
    <div className="pb-10">
      <PageShell title="Contact Us">
        <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-black/5 bg-white p-6">
              <div className="font-semibold text-gray-900">Get in Touch</div>
              <div className="mt-4 text-sm text-gray-600 space-y-3">
                <div>
                  <div className="font-medium text-gray-900">Phone</div>
                  <div>+91 92611 08356</div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Email</div>
                  <div>info@thebigbranding.com</div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Address</div>
                  <div>
                    Plot No 26 Hall No 1 Shyam Industrial Area Near Jagat Farm House Loni Ghaziabad Uttar
                    Pradesh
                  </div>
                  <div className="mt-2">Alberta, Canada</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={submit} className="rounded-3xl border border-black/5 bg-white p-6 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1">
                <label className="text-sm text-gray-600" htmlFor="cname">
                  Your Name
                </label>
                <input
                  id="cname"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-2 h-11 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                  placeholder="Name"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm text-gray-600" htmlFor="cemail">
                  Email
                </label>
                <input
                  id="cemail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="mt-2 h-11 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                  placeholder="you@example.com"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm text-gray-600" htmlFor="cphone">
                  Phone (optional)
                </label>
                <input
                  id="cphone"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="mt-2 h-11 w-full rounded-xl border border-black/10 px-4 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                  placeholder="+91 ..."
                />
              </div>
              <div className="sm:col-span-1 flex items-end">
                <div className="text-sm text-gray-600">
                  We respond within <span className="font-medium text-gray-900">1-2 business days</span>.
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm text-gray-600" htmlFor="cmsg">
                  Message
                </label>
                <textarea
                  id="cmsg"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="mt-2 min-h-[120px] w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-200)]"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="sm:col-span-2 h-11 rounded-xl bg-[var(--brand-600)] text-white font-medium hover:bg-[var(--brand-700)] transition"
              >
                {status === 'sent' ? 'Submitted!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </PageShell>
    </div>
  )
}

