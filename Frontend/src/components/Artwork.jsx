import { useMemo, useState } from 'react'

export default function Artwork({ variant = 0, className = '' }) {
  const aiBase =
    '/@fs/C:/Users/shash/.cursor/projects/d-project/assets/' // Vite dev static path for generated images

  const aiImg = useMemo(() => {
    if (variant < 1 || variant > 6) return null
    return `${aiBase}ai-art-${variant}.png`
  }, [variant])

  const [imgOk, setImgOk] = useState(Boolean(aiImg))

  // If AI image isn't accessible (first run / missing file), fallback to SVG artwork.
  if (aiImg && imgOk) {
    return (
      <img
        className={`${className} object-cover`}
        src={aiImg}
        alt="Generated AI artwork"
        onError={() => setImgOk(false)}
        loading="lazy"
      />
    )
  }

  const gradients = [
    ['#7f2aff', '#c084fc'],
    ['#6a19e6', '#aa3bff'],
    ['#9b52ff', '#45108f'],
    ['#b97eff', '#7f2aff'],
    ['#d3b0ff', '#6a19e6'],
  ]

  const [from, to] = gradients[variant % gradients.length]
  const id = `g-${variant}-${Math.abs(from.length * 17 + to.length * 31)}`

  return (
    <svg
      className={className}
      viewBox="0 0 400 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Generated artwork"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>

      <rect width="400" height="260" rx="26" fill={`url(#${id})`} />
      <circle cx={80 + (variant % 5) * 12} cy="86" r="56" fill="rgba(255,255,255,0.18)" />
      <circle cx={270} cy={170 - (variant % 3) * 18} r="86" fill="rgba(255,255,255,0.10)" />
      <path
        d="M-10 190 C 70 120, 140 260, 220 200 C 310 130, 350 210, 420 170 L 420 280 L -10 280 Z"
        fill="rgba(255,255,255,0.14)"
      />
      <path
        d="M40 40 H360"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

