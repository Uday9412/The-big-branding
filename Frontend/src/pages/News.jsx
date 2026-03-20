import PageShell from './PageShell.jsx'

const posts = [
  { title: 'Brand Strategy Checklist', date: '2025-09-12', summary: 'How to align positioning with business growth.' },
  { title: 'Design That Converts', date: '2025-08-21', summary: 'Practical UI patterns for better engagement.' },
  { title: 'Website Development Best Practices', date: '2025-07-30', summary: 'Performance, SEO, and accessibility essentials.' },
]

export default function News() {
  return (
    <PageShell title="News">
      <div className="mt-6 grid gap-4">
        {posts.map((p) => (
          <article key={p.title} className="rounded-3xl border border-black/5 bg-white p-6 hover:shadow-sm transition">
            <div className="text-sm text-gray-500">{p.date}</div>
            <div className="mt-2 text-lg font-semibold text-gray-900">{p.title}</div>
            <div className="mt-2 text-sm text-gray-600">{p.summary}</div>
            <div className="mt-4">
              <button type="button" className="h-10 px-4 rounded-xl border border-black/10 bg-white text-sm font-medium hover:bg-[#f5edff]">
                Read more
              </button>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}

