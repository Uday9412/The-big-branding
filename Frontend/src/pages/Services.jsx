import PageShell from './PageShell.jsx'

const services = [
  'Mobile application',
  'Digital marketing',
  'Graphic Designing',
  'Website development',
  'Social Media marketing',
]

export default function Services() {
  return (
    <PageShell title="Our Services">
      <p className="mt-2 text-sm text-gray-600">
        We go beyond aesthetics and focus on strategic branding that aligns with your business goals.
      </p>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div key={s} className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="font-semibold text-gray-900">{s}</div>
            <div className="mt-2 text-sm text-gray-600">
              Tailored solutions designed for modern growth.
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

