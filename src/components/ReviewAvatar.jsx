import Image from 'next/image'

// Reviewer avatar: the client's logo/photo when we have one, otherwise initials.
export default function ReviewAvatar({ t, size = 40 }) {
  if (t.logo) {
    return (
      <span
        className="relative block rounded-full overflow-hidden flex-shrink-0 bg-white ring-1 ring-white/15"
        style={{ width: size, height: size }}
      >
        <Image src={t.logo} alt={t.company || t.name} fill sizes={`${size * 2}px`} className="object-cover" />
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
