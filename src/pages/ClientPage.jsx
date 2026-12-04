'use client'

// /clients/<slug> — everything about one client in one place:
// review(s), results, portfolio and the services we delivered.
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi'
import { getClient, clients } from '../data/clients'
import { projects } from '../data/portfolio'
import { caseStudies } from '../data/caseStudies'
import { testimonials } from '../data/testimonials'
import { serviceMenu } from '../data/serviceMenu'
import { ProjectProofCard } from '../components/ServiceProof'
import { ReviewCard } from '../components/ReviewBits'
import Footer from '../components/Footer'

const divider = { borderTop: '1px solid rgba(255,255,255,0.06)' }

export default function ClientPage({ slug }) {
  const client = getClient(slug)
  if (!client) return null

  const work = client.projects.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  const reviews = testimonials.filter((t) => client.reviews.includes(t.name))
  const services = client.services.map((s) => serviceMenu.find((c) => c.slug === s)).filter(Boolean)
  const results = work.flatMap((p) => (caseStudies[p.slug]?.metrics || []).map((m) => ({ ...m, project: p }))).slice(0, 8)
  const more = clients.filter((c) => c.slug !== slug && !c.pending).slice(0, 6)

  return (
    <div>
      {/* Hero */}
      <section className="pt-36 pb-16 relative overflow-hidden">
        <div className="w-full max-w-[78rem] mx-auto px-4">
          <nav className="flex items-center gap-1.5 text-xs text-white/30 mb-8 font-medium">
            <Link href="/" className="hover:text-white/60">Home</Link>
            <span className="text-white/20">/</span>
            <Link href="/success-stories" className="hover:text-white/60">Clients</Link>
            <span className="text-white/20">/</span>
            <span className="text-white/60">{client.name}</span>
          </nav>
          <div className="grid lg:grid-cols-[auto_1fr] gap-10 items-center">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-3xl bg-white flex items-center justify-center p-6 shadow-2xl">
              <img src={client.logo} alt={`${client.name} logo`} className="max-w-full max-h-full object-contain" />
            </div>
            <div>
              {client.industry && <p className="eyebrow mb-4">{client.industry}</p>}
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">{client.name}</h1>
              <p className="section-copy max-w-2xl">
                {client.summary || 'A Squad Tech client. The full case study for this partnership is being written up.'}
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {services.map((s) => (
                  <Link key={s.slug} href={s.href} className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/10 text-white/70 hover:text-white hover:border-[#f58e1e]/50 transition-colors">
                    {s.title}
                  </Link>
                ))}
                {client.website && (
                  <a href={client.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#f58e1e] border border-[#f58e1e]/30">
                    Live site <FiArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
              {/* In-page jump links */}
              <div className="flex flex-wrap gap-4 mt-8 text-sm">
                {reviews.length > 0 && <a href="#review" className="text-white/60 hover:text-white">Review</a>}
                {results.length > 0 && <a href="#results" className="text-white/60 hover:text-white">Results</a>}
                {work.length > 0 && <a href="#portfolio" className="text-white/60 hover:text-white">Portfolio</a>}
                {services.length > 0 && <a href="#services" className="text-white/60 hover:text-white">Services</a>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Review */}
      {reviews.length > 0 && (
        <section id="review" className="section-light py-16 scroll-mt-24">
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <p className="eyebrow mb-6">In Their Words</p>
            <div className={`grid gap-5 ${reviews.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
              {reviews.map((t) => (
                <ReviewCard key={t.name} t={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Results */}
      {results.length > 0 && (
        <section id="results" className="py-16 scroll-mt-24" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <p className="eyebrow mb-4">Results</p>
            <h2 className="section-title mb-10">
              The <span className="brand-text">Numbers</span>
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {results.map((r, i) => (
                <Link key={i} href={`/portfolio/${r.project.slug}`} className="card text-center py-7 hover:-translate-y-0.5 transition-transform">
                  <p className="text-3xl font-bold brand-text mb-1">{r.value}</p>
                  <p className="text-white/55 text-xs uppercase tracking-wider">{r.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio */}
      {work.length > 0 && (
        <section id="portfolio" className="py-16 scroll-mt-24" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <p className="eyebrow mb-4">Portfolio</p>
            <h2 className="section-title mb-10">
              What We Built for <span className="brand-text">{client.name}</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {work.map((p) => (
                <ProjectProofCard key={p.slug} project={p} showClient={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services delivered */}
      {services.length > 0 && (
        <section id="services" className="py-16 scroll-mt-24" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <p className="eyebrow mb-4">Services Delivered</p>
            <h2 className="section-title mb-10">
              Want the <span className="brand-text">Same?</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((s) => {
                const Icon = s.icon
                return (
                  <Link key={s.slug} href={s.href} className="card group block hover:border-white/20">
                    <Icon className="w-5 h-5 mb-4" style={{ color: s.accentColor }} />
                    <h3 className="text-white font-semibold mb-1.5">{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{s.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: s.accentColor }}>
                      Portfolio, pricing &amp; FAQs <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {client.pending && (
        <section className="py-12" style={divider}>
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <div className="card p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-white font-semibold text-lg mb-1">Case study coming soon</p>
                <p className="text-white/50 text-sm">We&apos;re writing up the work and results for {client.name}. In the meantime, see our other client stories.</p>
              </div>
              <Link href="/success-stories" className="btn-secondary px-5 py-2.5 text-sm shrink-0">
                Success Stories <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-orange py-16">
        <div className="w-full max-w-[78rem] mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Want results like {client.name}?</h2>
            <p className="text-white/85">
              <FiCheck className="inline w-4 h-4 mr-1" /> See the work before you pay · No lock-in contracts
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary px-6 py-3 text-sm">
              Contact Us <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/start" className="btn-secondary px-6 py-3 text-sm">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* More clients */}
      {more.length > 0 && (
        <section className="py-16">
          <div className="w-full max-w-[78rem] mx-auto px-4">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-6">More clients</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {more.map((c) => (
                <Link key={c.slug} href={`/clients/${c.slug}`} className="card p-4 flex flex-col items-center gap-3 text-center hover:border-white/20">
                  <span className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2">
                    <img src={c.logo} alt="" className="max-w-full max-h-full object-contain" loading="lazy" />
                  </span>
                  <span className="text-white/70 text-xs font-semibold">{c.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  )
}
