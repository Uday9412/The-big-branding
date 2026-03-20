import PageShell from './PageShell.jsx'

const faqs = [
  {
    q: 'How do I get started with The Big Branding?',
    a: 'Simply reach out via the contact page or email us with your project details. Our team will schedule a consultation to understand your needs and provide a tailored solution.',
  },
  {
    q: 'Do you work with startups and small businesses?',
    a: 'Yes! We love working with businesses of all sizes, from startups to established enterprises. Our goal is to help brands grow and make a lasting impact.',
  },
  {
    q: 'What industries do you specialize in?',
    a: 'We work with retail, technology, healthcare, fashion, hospitality, real estate, and more. Our expertise adapts to fit your unique brand needs.',
  },
]

export default function FAQs() {
  return (
    <PageShell title="FAQs">
      <div className="mt-6 grid gap-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-3xl border border-black/5 bg-white p-6">
            <div className="font-semibold text-gray-900">{f.q}</div>
            <div className="mt-2 text-sm text-gray-600 leading-relaxed">{f.a}</div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

