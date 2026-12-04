'use client'

import Link from 'next/link'
import { stripClients } from '../data/clients'

// Duplicate so -50% translate = exactly one set width, guaranteed seamless loop
const track = [...stripClients, ...stripClients]

function ClientLogo({ client, hidden }) {
  return (
    <Link
      href={`/clients/${client.slug}`}
      aria-label={`${client.name}: reviews, results and work`}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      data-cursor
      className="group flex-shrink-0 flex flex-col items-center justify-center gap-2 px-8 py-2 rounded-2xl"
    >
      <img
        src={client.logo}
        alt={client.name}
        className={`${client.large ? 'h-20' : 'h-14'} w-auto object-contain max-w-[200px] transition-all duration-300 [filter:brightness(0)_invert(1)_opacity(0.5)] group-hover:[filter:none] group-focus-visible:[filter:none]`}
        loading="lazy"
        decoding="async"
      />
      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#f58e1e] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        View work →
      </span>
    </Link>
  )
}

export default function Clients() {
  return (
    <section className="py-14 border-y border-white/5 overflow-hidden">
      <div className="w-full max-w-[78rem] mx-auto px-4 mb-8 text-center">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">
          Trusted by <span style={{ color: '#f58e1e' }}>67+ companies</span> worldwide · click a logo to see the work
        </p>
      </div>

      <div className="relative">
        {/* Scrolling track — pause on hover/focus */}
        <div
          className="flex items-center animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
          style={{ willChange: 'transform', width: 'max-content' }}
        >
          {track.map((client, i) => (
            <ClientLogo key={i} client={client} hidden={i >= stripClients.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
