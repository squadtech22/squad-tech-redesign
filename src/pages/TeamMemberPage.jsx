'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiArrowUpRight, FiArrowLeft, FiClock, FiCalendar, FiEdit3 } from 'react-icons/fi'
import { teamWithPages, getTeamMember } from '../data/team'
import { posts } from '../data/blog'
import { SOCIAL_NETWORKS } from '../components/socialNetworks'
import useScrollReveal from '../hooks/useScrollReveal'
import Footer from '../components/Footer'

const divider = { borderTop: '1px solid rgba(255,255,255,0.06)' }

export default function TeamMemberPage({ slug }) {
  const member = getTeamMember(slug)
  if (!member) return null

  const firstName = member.name.split(' ')[0]
  const articles = posts.filter((p) => p.author?.slug === member.slug)
  const others = teamWithPages.filter((m) => m.slug !== member.slug)

  return (
    <div>
      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[520px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(231,49,3,0.10) 0%, transparent 65%)' }}
        />
        <div className="w-full max-w-[78rem] mx-auto px-4 relative z-10">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/30 mb-8 font-medium">
            <Link href="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span className="text-white/20">/</span>
            <Link href="/about" className="hover:text-white/60 transition-colors">About</Link>
            <span className="text-white/20">/</span>
            <span className="text-white/60">{member.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
            {/* Portrait card */}
            <div className="mega-item-in rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_24px_70px_rgba(231,49,3,0.18)]" style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #111 100%)' }}>
              <div className="px-6 pt-6 pb-5">
                <p className="text-5xl font-black leading-none brand-text tracking-tight">{member.trait}</p>
                <p className="mt-2 text-right text-xs font-bold uppercase tracking-[0.14em] text-white">{member.specialty}</p>
              </div>
              <div className="relative aspect-square">
                {member.photo ? (
                  <Image src={member.photo} alt={`${member.name}, ${member.role}`} fill priority sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-8xl font-black text-white/20">{member.initials}</div>
                )}
              </div>
            </div>

            {/* Details */}
            <div>
              <p className="eyebrow mb-4">{member.role}</p>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5">{member.name}</h1>
              <p className="section-copy text-lg mb-6">{member.bio}</p>

              {member.skills?.length > 0 && (
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 border border-white/15" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {member.socials?.some((s) => s.url) && (
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">Find {firstName} Online</p>
                  <div className="flex flex-wrap gap-2.5">
                    {member.socials.map((s) => {
                      const net = SOCIAL_NETWORKS[s.network]
                      if (!net || !s.url) return null
                      const Icon = net.icon
                      return (
                        <a
                          key={`${s.network}-${s.url}`}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 pl-2 pr-4 py-2 rounded-full border border-white/12 text-sm text-white/75 hover:text-white hover:border-transparent hover:-translate-y-0.5 transition-all duration-200"
                          style={{ background: 'rgba(255,255,255,0.04)' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(231,49,3,0.9), rgba(245,142,30,0.9))' }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                        >
                          <span className="w-7 h-7 rounded-full flex items-center justify-center bg-white/10">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          {net.label}
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Link href="/start" className="btn-primary px-6 py-3 text-sm">
                  Work With {firstName} <FiArrowRight className="w-4 h-4" />
                </Link>
                {articles.length > 0 && (
                  <a href="#articles" className="btn-secondary px-6 py-3 text-sm">
                    <FiEdit3 className="w-4 h-4" /> {articles.length} Articles
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      {articles.length > 0 && (
        <section id="articles" className="py-20 scroll-mt-24" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">Articles</p>
                <h2 className="section-title">
                  Written by <span className="brand-text">{firstName}</span>
                </h2>
              </div>
              <Link href="/blogs" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
                All Blogs <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {articles.map((post, i) => (
                <ArticleCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Rest of the team */}
      <section className="py-20" style={divider}>
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-3">The Squad</p>
              <h2 className="section-title">Meet the <span className="brand-text">Rest of the Team</span></h2>
            </div>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/50 hover:text-white transition-colors">
              <FiArrowLeft className="w-4 h-4" /> Back to About
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {others.map((m) => (
              <Link key={m.slug} href={`/team/${m.slug}`} className="group card p-0 overflow-hidden flex items-center gap-4 pr-5 hover:border-white/20 hover:-translate-y-1 transition-all duration-300">
                <span className="relative w-24 h-24 flex-shrink-0 overflow-hidden">
                  {m.photo && <Image src={m.photo} alt={m.name} fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-white font-semibold">{m.name}</span>
                  <span className="block text-white/45 text-xs truncate">{m.role}</span>
                </span>
                <FiArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-[#f58e1e] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function ArticleCard({ post, index }) {
  const { ref, visible } = useScrollReveal()
  return (
    <Link
      ref={ref}
      href={`/blogs/${post.slug}`}
      className={`group card p-0 overflow-hidden flex flex-col transition-all duration-700 hover:border-white/20 hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      {post.image && (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#f58e1e] mb-2">{post.category}</p>
        <h3 className="text-white font-semibold text-base leading-snug mb-2">{post.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-4 text-xs text-white/35">
          {post.date && <span className="inline-flex items-center gap-1.5"><FiCalendar className="w-3.5 h-3.5" />{post.date}</span>}
          {post.readTime && <span className="inline-flex items-center gap-1.5"><FiClock className="w-3.5 h-3.5" />{post.readTime}</span>}
        </div>
      </div>
    </Link>
  )
}
