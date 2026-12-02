'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { serviceMenu } from '../data/serviceMenu'
import { resourceGroups, resourcePaths } from '../data/resourceMenu'
import { usePathname } from 'next/navigation'
import { FiMenu, FiX, FiChevronDown, FiChevronRight, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'

const rgb = (hex) => (hex === '#e73103' ? '231,49,3' : '245,142,30')

const navLinks = [
  { label: 'Services', href: '/services', dropdown: 'services', mega: serviceMenu, headerLabel: 'All Services', headerHref: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Why Squad?', dropdown: 'resources', groups: resourceGroups, activePaths: resourcePaths },
  {
    label: 'Company',
    dropdown: 'company',
    activePaths: ['/about', '/team'],
    items: [
      { label: 'About Us', href: '/about' },
      { label: 'Team', href: '/team' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileDropdown, setMobileDropdown] = useState(null)
  const [activeCat, setActiveCat] = useState(0)
  const [mobileCat, setMobileCat] = useState(null)
  const navRef = useRef(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setMobileDropdown(null); setOpenDropdown(null) }, [pathname])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isActive = (link) => {
    if (link.activePaths) return link.activePaths.some((p) => pathname.startsWith(p))
    if (link.href === '/') return pathname === '/'
    return link.href ? pathname.startsWith(link.href) : false
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10' : ''
      }`}
      style={{
        background: scrolled ? 'color-mix(in srgb, #060606 72%, transparent)' : 'transparent',
        backdropFilter: scrolled ? 'blur(22px)' : 'none',
      }}
    >
      <nav ref={navRef} className="relative w-full max-w-[78rem] mx-auto px-4 flex items-center justify-between py-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0" aria-label="Squad Tech Solution home">
          <img
            src="/images/logo.avif"
            alt="Squadtech Solution"
            className="h-12 w-auto object-contain"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={(e) => {
              e.target.style.display = 'none'
              const fb = e.target.nextSibling
              if (fb) fb.style.display = 'flex'
            }}
          />
          <span className="hidden items-center gap-2 text-white font-bold text-xl">
            Squad<span className="brand-text">Tech</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link)
            if (link.dropdown) {
              const isOpen = openDropdown === link.dropdown
              return (
                <li key={link.label} className={link.mega || link.groups ? 'static' : 'relative'}>
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : link.dropdown)}
                    onMouseEnter={() => setOpenDropdown(link.dropdown)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-1 ${
                      active ? 'text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <FiChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 transition-transform duration-200 origin-left rounded-full ${
                        active ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      style={{ background: 'linear-gradient(90deg, #e73103, #f58e1e)' }}
                    />
                  </button>

                  {/* Mega menu panel */}
                  {link.mega && (() => {
                    const cat = link.mega[activeCat] || link.mega[0]
                    const c = rgb(cat.accentColor)
                    const CatIcon = cat.icon
                    return (
                    <div
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={`absolute top-full inset-x-4 mx-auto max-w-4xl origin-top rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 ease-out ${
                        isOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 -translate-y-3 scale-[0.98] pointer-events-none'
                      }`}
                      style={{ background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(24px)', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
                    >
                      {/* Accent line */}
                      <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #e73103, #f58e1e, transparent)' }} />

                      <div className="grid grid-cols-[17rem_1fr]">
                        {/* Left: categories */}
                        <ul className="p-3 border-r border-white/5 bg-white/[0.015]">
                          {link.mega.map((item, idx) => {
                            const isActiveCat = idx === activeCat
                            const ic = rgb(item.accentColor)
                            const ItemIcon = item.icon
                            return (
                              <li key={item.title}>
                                <Link
                                  href={item.href}
                                  onMouseEnter={() => setActiveCat(idx)}
                                  onFocus={() => setActiveCat(idx)}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                                    isActiveCat ? 'text-white bg-white/[0.06]' : 'text-white/55 hover:text-white'
                                  }`}
                                >
                                  <span
                                    className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all duration-300 ${isActiveCat ? 'opacity-100' : 'opacity-0'}`}
                                    style={{ background: item.accentColor }}
                                  />
                                  <span
                                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                                    style={{
                                      background: isActiveCat ? `rgba(${ic},0.18)` : 'rgba(255,255,255,0.04)',
                                      border: `1px solid ${isActiveCat ? `rgba(${ic},0.35)` : 'rgba(255,255,255,0.06)'}`,
                                    }}
                                  >
                                    <ItemIcon className="w-4 h-4" style={{ color: isActiveCat ? item.accentColor : 'rgba(255,255,255,0.5)' }} />
                                  </span>
                                  <span className="flex-1 font-medium">{item.title}</span>
                                  <FiChevronRight
                                    className={`w-4 h-4 transition-all duration-300 ${isActiveCat ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'}`}
                                    style={{ color: item.accentColor }}
                                  />
                                </Link>
                              </li>
                            )
                          })}
                        </ul>

                        {/* Right: sub-services of the hovered category */}
                        <div key={cat.title} className="mega-pane-in relative p-6 flex flex-col">
                          <div
                            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
                            style={{ background: `radial-gradient(circle, rgba(${c},0.14), transparent 70%)` }}
                          />
                          <div className="relative flex items-start gap-4 mb-5" style={{ animationDelay: '0ms' }}>
                            <span
                              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{ background: `rgba(${c},0.14)`, border: `1px solid rgba(${c},0.3)` }}
                            >
                              <CatIcon className="w-5 h-5" style={{ color: cat.accentColor }} />
                            </span>
                            <div>
                              <p className="text-white font-semibold text-base">{cat.title}</p>
                              <p className="text-white/45 text-sm leading-relaxed mt-1">{cat.description}</p>
                            </div>
                          </div>

                          <ul className={`relative grid ${cat.items.length > 8 ? 'grid-cols-3 gap-1' : 'grid-cols-2 gap-1.5'}`} style={{ animationDelay: '60ms' }}>
                            {cat.items.map((item, i) => (
                              <li key={item.label} className="mega-item-in" style={{ animationDelay: `${80 + i * 40}ms` }}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group/sub flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm text-white/65 border border-transparent hover:text-white hover:bg-white/[0.04] hover:border-white/10 transition-all duration-200"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-transform duration-200 group-hover/sub:scale-150" style={{ background: cat.accentColor }} />
                                    {item.label}
                                  </span>
                                  <FiArrowUpRight
                                    className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0 transition-all duration-200"
                                    style={{ color: cat.accentColor }}
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>

                          <div className="relative mt-auto pt-5 flex flex-wrap items-center justify-between gap-3" style={{ animationDelay: '120ms' }}>
                            <Link
                              href={cat.href}
                              onClick={() => setOpenDropdown(null)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5"
                              style={{ color: cat.accentColor }}
                            >
                              Explore {cat.title} <FiArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                              href={link.headerHref}
                              onClick={() => setOpenDropdown(null)}
                              className="text-xs font-semibold text-white/40 uppercase tracking-widest hover:text-white transition-colors"
                            >
                              {link.headerLabel}
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    )
                  })()}

                  {/* Grouped mega menu (Resources) */}
                  {link.groups && (
                    <div
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={`absolute top-full inset-x-4 mx-auto max-w-5xl origin-top rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 ease-out ${
                        isOpen ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' : 'opacity-0 -translate-y-3 scale-[0.98] pointer-events-none'
                      }`}
                      style={{ background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(24px)', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
                    >
                      <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #e73103, #f58e1e, transparent)' }} />
                      <div key={isOpen ? 'open' : 'closed'} className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 p-5">
                        {link.groups.map((group, gi) => (
                          <div key={group.title} className="mega-item-in" style={{ animationDelay: `${gi * 60}ms` }}>
                            <p className="flex items-center gap-2 px-3 mb-2 text-[11px] font-semibold uppercase tracking-widest text-white/40">
                              <span className="w-1.5 h-1.5 rounded-full" style={{ background: group.color }} />
                              {group.title}
                            </p>
                            <ul className="space-y-0.5">
                              {group.items.map((item) => {
                                const ItemIcon = item.icon
                                return (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setOpenDropdown(null)}
                                      className="group/res flex items-start gap-3 px-3 py-2.5 rounded-xl border border-transparent hover:bg-white/[0.04] hover:border-white/10 transition-all duration-200"
                                    >
                                      <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/[0.06] bg-white/[0.04] transition-all duration-300 group-hover/res:scale-110">
                                        <ItemIcon className="w-4 h-4 text-white/50 transition-colors duration-200 group-hover/res:text-[var(--res-c)]" style={{ '--res-c': group.color }} />
                                      </span>
                                      <span className="min-w-0 flex-1">
                                        <span className="flex items-center gap-1 text-sm font-medium text-white/80 group-hover/res:text-white transition-colors">
                                          {item.label}
                                          <FiArrowRight
                                            className="w-3 h-3 opacity-0 -translate-x-1 group-hover/res:opacity-100 group-hover/res:translate-x-0 transition-all duration-200"
                                            style={{ color: group.color }}
                                          />
                                        </span>
                                        <span className="block text-xs text-white/40 leading-snug mt-0.5">{item.desc}</span>
                                      </span>
                                    </Link>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 px-8 py-3 border-t border-white/5 bg-white/[0.02]">
                        <Link href="/reviews" onClick={() => setOpenDropdown(null)} className="group/tp flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors">
                          <span className="flex gap-0.5" aria-hidden="true">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#00B67A">
                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                              </svg>
                            ))}
                          </span>
                          5-star client reviews on Trustpilot &amp; Facebook
                        </Link>
                        <Link href="/start" onClick={() => setOpenDropdown(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#f58e1e] hover:gap-2.5 transition-all">
                          Start a Project <FiArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Dropdown panel */}
                  {!link.mega && !link.groups && (
                  <div
                    onMouseLeave={() => setOpenDropdown(null)}
                    className={`absolute top-full left-0 mt-2 w-56 rounded-2xl border border-white/10 overflow-hidden transition-all duration-200 ${
                      isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}
                    style={{ background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(24px)', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}
                  >
                    <div className="p-2">
                      {link.headerLabel && (
                        <>
                          <Link
                            href={link.headerHref}
                            className="flex items-center px-3 py-2 text-xs font-semibold text-white/30 uppercase tracking-widest hover:text-white/50 transition-colors"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {link.headerLabel}
                          </Link>
                          <div className="h-px bg-white/5 mx-3 mb-1" />
                        </>
                      )}
                      {link.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className={`block px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                            pathname.startsWith(item.href) && item.href !== '/'
                              ? 'text-white bg-white/8'
                              : 'text-white/60 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                  )}
                </li>
              )
            }
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 group block ${
                    active ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 transition-transform duration-200 origin-left rounded-full ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    style={{ background: 'linear-gradient(90deg, #e73103, #f58e1e)' }}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        {/* CTA */}
        <div className="hidden md:block">
          <Link href="/start" data-magnetic className="btn-primary text-sm px-5 py-2.5">
            Start a Project
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl border border-white/10 text-white/70 hover:text-white transition-colors"
          style={{ background: 'rgba(255,255,255,0.04)' }}
          aria-label="Toggle menu"
        >
          {open ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden border-b border-white/10 ${
          open ? 'max-h-screen' : 'max-h-0'
        }`}
        style={{ background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(22px)' }}
      >
        <div className="w-full max-w-[78rem] mx-auto px-4 py-4 space-y-1">
          {navLinks.map((link) => {
            const active = isActive(link)
            if (link.dropdown) {
              const isOpen = mobileDropdown === link.dropdown
              return (
                <div key={link.label}>
                  <button
                    onClick={() => setMobileDropdown(isOpen ? null : link.dropdown)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 flex items-center justify-between ${
                      active ? 'text-white bg-white/5' : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                    <FiChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {link.groups ? (
                  <div className={`transition-all duration-200 ${isOpen ? 'max-h-[60vh] overflow-y-auto' : 'max-h-0 overflow-hidden'}`}>
                    <div className="pl-4 pt-1 pb-2 space-y-4">
                      {link.groups.map((group) => (
                        <div key={group.title}>
                          <p className="flex items-center gap-2 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/40">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: group.color }} />
                            {group.title}
                          </p>
                          {group.items.map((item) => {
                            const ItemIcon = item.icon
                            return (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors duration-200"
                              >
                                <ItemIcon className="w-4 h-4 flex-shrink-0" style={{ color: group.color }} />
                                {item.label}
                              </Link>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                  ) : link.mega ? (
                  <div className={`transition-all duration-200 ${isOpen ? 'max-h-[60vh] overflow-y-auto' : 'max-h-0 overflow-hidden'}`}>
                    <div className="pl-4 pt-1 pb-2 space-y-3">
                      <Link
                        href={link.headerHref}
                        className="block px-4 py-2.5 rounded-xl text-xs text-white/40 font-semibold uppercase tracking-widest hover:text-white/60 transition-colors"
                      >
                        {link.headerLabel}
                      </Link>
                      {link.mega.map((cat, idx) => {
                        const catOpen = mobileCat === idx
                        const CatIcon = cat.icon
                        return (
                          <div key={cat.title}>
                            <button
                              onClick={() => setMobileCat(catOpen ? null : idx)}
                              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                                catOpen ? 'text-white bg-white/5' : 'text-white/70 hover:text-white'
                              }`}
                            >
                              <CatIcon className="w-4 h-4 flex-shrink-0" style={{ color: cat.accentColor }} />
                              <span className="flex-1 text-left">{cat.title}</span>
                              <FiChevronDown className={`w-4 h-4 transition-transform duration-300 ${catOpen ? 'rotate-180' : ''}`} />
                            </button>
                            <div
                              className="grid transition-all duration-300 ease-out"
                              style={{ gridTemplateRows: catOpen ? '1fr' : '0fr', opacity: catOpen ? 1 : 0 }}
                            >
                              <div className="overflow-hidden">
                                <Link href={cat.href} className="block pl-11 pr-4 pt-2 pb-1 text-xs font-semibold" style={{ color: cat.accentColor }}>
                                  Explore {cat.title} →
                                </Link>
                                {cat.items.map((item) => (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    className="block pl-11 pr-4 py-2 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-colors duration-200"
                                  >
                                    {item.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                  ) : (
                  <div className={`overflow-hidden transition-all duration-200 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="pl-4 pt-1 space-y-1">
                      {link.headerLabel && (
                        <Link
                          href={link.headerHref}
                          className="block px-4 py-2.5 rounded-xl text-xs text-white/40 font-semibold uppercase tracking-widest hover:text-white/60 transition-colors"
                        >
                          {link.headerLabel}
                        </Link>
                      )}
                      {link.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`block px-4 py-2.5 rounded-xl text-sm transition-colors duration-200 ${
                            pathname.startsWith(item.href)
                              ? 'text-white bg-white/5'
                              : 'text-white/50 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                  )}
                </div>
              )
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 block ${
                  active ? 'text-white bg-white/5' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="pt-2">
            <Link href="/start" className="btn-primary w-full py-3 text-sm flex justify-center">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
