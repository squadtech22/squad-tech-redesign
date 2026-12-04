'use client'

import { useState } from 'react'

// Reviewer avatar: the reviewer's own photo when we have one, then the client's
// logo, otherwise initials. Falls through automatically if an image is missing.
export default function ReviewAvatar({ t, size = 40 }) {
  const sources = [t.photo, t.logo].filter(Boolean)
  const [idx, setIdx] = useState(0)
  const src = sources[idx]

  if (src) {
    return (
      <span
        className="relative block rounded-full overflow-hidden flex-shrink-0 bg-white ring-1 ring-white/15"
        style={{ width: size, height: size }}
      >
        <img
          src={src}
          alt={t.photo && idx === 0 ? t.name : t.company || t.name}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          onError={() => setIdx((i) => i + 1)}
          // The image may have failed before hydration attached onError
          ref={(el) => {
            if (el && el.complete && el.naturalWidth === 0) setIdx((i) => (i === idx ? i + 1 : i))
          }}
        />
      </span>
    )
  }
  return (
    <span
      className="rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${t.color}, #f58e1e)` }}
    >
      {t.initials}
    </span>
  )
}
