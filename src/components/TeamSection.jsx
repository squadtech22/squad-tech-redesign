'use client'

import { useState } from 'react'
import Image from 'next/image'
import { FiPlus } from 'react-icons/fi'
import { FaInstagram, FaBehance, FaXTwitter, FaThreads, FaPinterestP, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6'
import { SiLinktree } from 'react-icons/si'
import { team } from '../data/team'
import useScrollReveal from '../hooks/useScrollReveal'

const NETWORKS = {
  instagram: { icon: FaInstagram, label: 'Instagram' },
  behance: { icon: FaBehance, label: 'Behance' },
  x: { icon: FaXTwitter, label: 'X' },
  threads: { icon: FaThreads, label: 'Threads' },
  pinterest: { icon: FaPinterestP, label: 'Pinterest' },
  facebook: { icon: FaFacebookF, label: 'Facebook' },
  linkedin: { icon: FaLinkedinIn, label: 'LinkedIn' },
  linktree: { icon: SiLinktree, label: 'Linktree' },
}

export default function TeamSection() {
  const { ref, visible } = useScrollReveal()

  return (
    <section className="py-24 relative overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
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
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamCard({ member, index }) {
  const [open, setOpen] = useState(false)
  const { ref, visible } = useScrollReveal()
  const panelId = `team-socials-${index}`

  return (
    <article
      ref={ref}
      className={`group flex flex-col gap-2 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* Portrait card */}
      <div
        className="rounded-3xl overflow-hidden border border-white/[0.06] transition-all duration-500 group-hover:border-[#f58e1e]/40 group-hover:shadow-[0_18px_50px_rgba(231,49,3,0.22)]"
        style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #111 100%)' }}
      >
        {/* Trait + specialty */}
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
            <span
              className="text-[9rem] leading-none font-black select-none translate-y-6 transition-transform duration-700 group-hover:translate-y-3"
              style={{ WebkitTextStroke: '2px rgba(245,142,30,0.35)', color: 'transparent' }}
            >
              {member.initials}
            </span>
          </div>
        )}

        {/* Fade behind the social links so they stay readable */}
        <div className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />

        {/* Social links panel */}
        <div
          id={panelId}
          className={`absolute inset-x-4 bottom-[4.25rem] flex flex-wrap justify-center gap-2 transition-all duration-300 ${
            open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          {member.socials.map((s, i) => {
            const net = NETWORKS[s.network]
            if (!net) return null
            const Icon = net.icon
            return (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on ${net.label}`}
                tabIndex={open ? 0 : -1}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white bg-black/60 backdrop-blur border border-white/15 hover:border-transparent hover:scale-110 transition-all duration-200"
                style={{ transitionDelay: open ? `${i * 30}ms` : '0ms' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, #e73103, #f58e1e)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = '' }}
              >
                <Icon className="w-4 h-4" />
              </a>
            )
          })}
        </div>

        {/* Toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? `Hide ${member.name}'s social links` : `Show ${member.name}'s social links`}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl flex items-center justify-center bg-white text-black shadow-lg transition-all duration-300 hover:scale-110"
          style={open ? { background: 'linear-gradient(135deg, #e73103, #f58e1e)', color: '#fff' } : undefined}
        >
          <FiPlus className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
        </button>
        </div>
      </div>

      {/* Name & role */}
      <div className="flex-1 flex flex-col justify-center rounded-2xl px-5 py-5 text-center border border-white/[0.06] bg-white/[0.04] transition-colors duration-300 group-hover:border-[#f58e1e]/30">
        <h3 className="text-white font-bold text-lg">{member.name}</h3>
        <p className="text-white/55 text-sm mt-0.5">{member.role}</p>
      </div>
    </article>
  )
}
