import PageShell from './PageShell.jsx'

const items = [
  {
    title: 'Poster Design',
    tag: 'Design',
    hero: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0'
  },
  {
    title: 'Logo Design',
    tag: 'Brand',
    hero: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960'
  },
  {
    title: 'Social Media Post Design',
    tag: 'Social',
    hero: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb'
  },
  {
    title: 'Packaging Design',
    tag: 'Packaging',
    hero: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad'
  },
  {
    title: 'Website Design',
    tag: 'Web',
    hero: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'
  },
  {
    title: 'Brand Identity Kit',
    tag: 'Brand',
    hero: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6a'
  },
]

export default function Portfolio() {
  return (
    <PageShell title="Our Portfolio">
      <div className="mt-6 grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-black/5 bg-white overflow-hidden hover:shadow-sm transition group"
          >
            <div className="h-44 relative bg-gradient-to-br from-[#f5edff] to-white">
              <div className="absolute inset-0 p-4">
                
                {/* ✅ IMAGE HERE */}
                <img
                  src={p.hero}
                  alt={p.title}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition duration-300"
                />

              </div>
            </div>

            <div className="p-6">
              <div className="text-sm text-[#5714b8] font-semibold">{p.tag}</div>
              <div className="mt-1 text-gray-900 font-semibold">{p.title}</div>
              <div className="mt-3 text-sm text-gray-600">
                Discover more about our creative approach.
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}