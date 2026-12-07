'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiPlus } from 'react-icons/fi'
import { team, hasProfile } from '../data/team'
import useScrollReveal from '../hooks/useScrollReveal'

export default function TeamSection() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="team" className="py-24 relative overflow-hidden scroll-mt-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Soft arch pattern backdrop */}
      <div
        className="absolute inset-x-0 top-0 h-[360px] pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 100%, transparent 58%, rgba(255,255,255,0.035) 59%)',
          backgroundSize: '130px 160px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />
      <div className="w-full max-w-[78rem] mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="eyebrow mb-4">Team Members</p>
          <h2 className="section-title mb-4">
            Say Hello to <span className="brand-text">Our Squad</span>
          </h2>
          <p className="section-copy">
            The specialists who plan, create and report on your account. No juniors, no hand-offs, just people who care about your results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <TeamCard key={member.slug} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Tilt the portrait toward the pointer and move a soft glare with it
const TILT_MAX = 8 // degrees

function handleTilt(e) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - y) * TILT_MAX * 2}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * TILT_MAX * 2}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function resetTilt(e) {
  const el = e.currentTarget
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

function TeamCard({ member, index }) {
  const { ref, visible } = useScrollReveal()
  const hasPage = hasProfile(member)
  const href = `/team/${member.slug}`
  // Members without a profile page get the same card, just not clickable.
  const Wrap = hasPage ? Link : 'div'
  const linkProps = hasPage ? { href } : {}

  return (
    <article
      ref={ref}
      className={`group flex flex-col gap-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* Portrait card (whole card opens the profile) */}
      <Wrap
        {...linkProps}
        {...(hasPage && { 'aria-label': `View ${member.name}'s profile`, 'data-cursor': 'View' })}
        onPointerMove={handleTilt}
        onPointerLeave={resetTilt}
        className="relative block rounded-3xl overflow-hidden border border-white/[0.06] group-hover:border-[#f58e1e]/40 group-hover:shadow-[0_18px_50px_rgba(231,49,3,0.22)]"
        style={{
          background: 'linear-gradient(180deg, #1a1a1a 0%, #111 100%)',
          transform: 'perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
          transition: 'transform 250ms cubic-bezier(0.22, 1, 0.36, 1), border-color 500ms, box-shadow 500ms',
        }}
      >
        {/* Glare that follows the pointer */}
        <span
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(245,142,30,0.18), transparent 55%)' }}
        />
        <div className="px-5 pt-5 pb-4">
          <p className="text-4xl xl:text-[2.6rem] font-black leading-none brand-text tracking-tight">{member.trait}</p>
          <p className="mt-2 text-right text-[11px] xl:text-xs font-bold uppercase tracking-[0.14em] text-white">{member.specialty}</p>
        </div>

        <div className="relative aspect-square overflow-hidden">
          {member.photo ? (
            <Image
              src={member.photo}
              alt={`${member.name}, ${member.role}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-end justify-center" aria-hidden="true">
              <span className="text-[9rem] leading-none font-black select-none translate-y-6" style={{ WebkitTextStroke: '2px rgba(245,142,30,0.35)', color: 'transparent' }}>
                {member.initials}
              </span>
            </div>
          )}

          {/* + : opens the profile page */}
          {hasPage && (
            <span
              aria-hidden="true"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl flex items-center justify-center bg-white text-black shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-[#e73103] group-hover:to-[#f58e1e]"
            >
              <FiPlus className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
            </span>
          )}
        </div>
      </Wrap>

      {/* Name & role */}
      <Wrap
        {...linkProps}
        className="flex-1 flex flex-col justify-center rounded-2xl px-5 py-5 text-center border border-white/[0.06] bg-white/[0.04] transition-colors duration-300 group-hover:border-[#f58e1e]/30"
      >
        <h3 className="text-white font-bold text-lg">{member.name}</h3>
        <p className="text-white/55 text-sm mt-0.5">{member.role}</p>
      </Wrap>
    </article>
  )
}
