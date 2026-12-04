// Star rating + review-platform logo (shared by review components)

export function Stars({ color = '#00B67A', count = 5, size = 15 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < count ? color : 'rgba(255,255,255,0.15)'} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

export function SourceLogo({ source, size = 28 }) {
  if (source === 'facebook') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#1877F2" />
        <path d="M13.4 19.5v-6.2h2.1l.3-2.4h-2.4V9.4c0-.7.2-1.2 1.2-1.2h1.3V6.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.7H8.7v2.4h2.1v6.2h2.6z" fill="#fff" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#00B67A" />
      <path d="M12 16.5l-4.5 2.7 1.2-5-4-3.5 5.2-.4L12 5.5l2.1 4.8 5.2.4-4 3.5 1.2 5z" fill="white" />
    </svg>
  )
}
