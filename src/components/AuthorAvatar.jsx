import Image from 'next/image'

// Author avatar for the blog: team photo when available, otherwise initials.
export default function AuthorAvatar({ author, size = 36, className = '' }) {
  if (author?.photo) {
    return (
      <span
        className={`relative block rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#f58e1e]/40 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image src={author.photo} alt={author.name} fill sizes={`${size * 2}px`} className="object-cover" />
      </span>
    )
  }
  return (
    <span
      className={`rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${className}`}
      style={{ width: size, height: size, background: author?.gradient, fontSize: Math.max(10, Math.round(size * 0.36)) }}
    >
      {author?.initials}
    </span>
  )
}
