export default function PageShell({ title, children }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10" data-aos="fade-up">
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-900" data-aos="fade-up" data-aos-duration="600">
        {title}
      </h1>
      <div className="mt-3 text-gray-600" data-aos="fade-up" data-aos-duration="700">
        {children}
      </div>
    </div>
  )
}

