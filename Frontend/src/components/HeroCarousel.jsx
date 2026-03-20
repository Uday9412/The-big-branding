import { useEffect, useMemo, useState } from 'react'

export default function HeroCarousel({ images, intervalMs = 4500 }) {
  const slides = useMemo(() => images ?? [], [images])
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const id = setInterval(() => {
      setActive((v) => (v + 1) % slides.length)
    }, intervalMs)
    return () => clearInterval(id)
  }, [slides.length, intervalMs])

  if (slides.length === 0) return null

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[34px]">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((src, idx) => (
            <div key={src + idx} className="min-w-full">
              <img
                src={src}
                alt={`Hero slide ${idx + 1}`}
                className="h-[260px] sm:h-[320px] w-full object-cover"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={
                i === active
                  ? 'h-2.5 w-6 rounded-full bg-white shadow-sm'
                  : 'h-2 w-2 rounded-full bg-white/60 hover:bg-white/80 transition'
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}

