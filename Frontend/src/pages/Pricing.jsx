import PageShell from './PageShell.jsx'

const plans = [
  { name: 'Starter', price: '$299', desc: 'Brand refresh and basic assets for getting started.' },
  { name: 'Growth', price: '$699', desc: 'Complete branding + website design foundation.' },
  { name: 'Pro', price: '$1299', desc: 'Full strategy, creative delivery, and multi-channel support.' },
]

export default function Pricing() {
  return (
    <PageShell title="Pricing">
      <div className="mt-6 grid md:grid-cols-3 gap-5">
        {plans.map((p, idx) => (
          <div
            key={p.name}
            className={idx === 1 ? 'rounded-3xl border border-[var(--brand-200)] bg-[var(--brand-50)] p-6' : 'rounded-3xl border border-black/5 bg-white p-6'}
          >
            <div className={idx === 1 ? 'text-[var(--brand-700)] font-semibold' : 'text-gray-700 font-semibold'}>{p.name}</div>
            <div className="mt-3 text-4xl font-semibold text-gray-900">{p.price}</div>
            <div className="mt-2 text-sm text-gray-600">{p.desc}</div>
            <button
              type="button"
              className={idx === 1 ? 'mt-6 h-11 w-full rounded-xl bg-[var(--brand-600)] text-white font-medium hover:bg-[var(--brand-700)] transition' : 'mt-6 h-11 w-full rounded-xl border border-black/10 bg-white font-medium hover:bg-[var(--brand-50)] transition'}
            >
              Get started
            </button>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

