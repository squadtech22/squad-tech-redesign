'use client'

// Site-wide reminder of an in-progress squad, so visitors can keep browsing
// and return to check out.
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiUsers } from 'react-icons/fi'
import useSquad from '../hooks/useSquad'
import { linePrice, formatUSD } from '../data/squadRoles'

export default function SquadPill() {
  const { lines, count } = useSquad()
  const pathname = usePathname()
  if (!count || pathname === '/services/dedicated-team') return null
  const total = lines.reduce((n, l) => n + linePrice(l), 0)
  return (
    <Link
      href="/services/dedicated-team#build-your-squad"
      className="fixed bottom-5 left-5 z-[9998] inline-flex items-center gap-3 pl-3 pr-4 py-2.5 rounded-full text-white text-sm font-semibold shadow-2xl hover:-translate-y-0.5 transition-transform"
      style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
    >
      <span className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center">
        <FiUsers className="w-4 h-4" />
      </span>
      <span className="leading-tight">
        Your squad · {count}
        <span className="block text-[11px] font-medium text-white/80">{formatUSD(total)}/mo · Assemble →</span>
      </span>
    </Link>
  )
}
