'use client'

// "Build Your Squad" — pick dedicated team members like a cart, see monthly
// prices update live, keep browsing (the squad persists), then "Assemble My
// Squad" sends an inquiry (no payment is taken).
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { FiPlus, FiMinus, FiTrash2, FiUsers, FiCheck, FiArrowRight, FiShoppingBag, FiSend } from 'react-icons/fi'
import { squadRoles, ROLE_GROUPS, LEVELS, HOURS, linePrice, formatUSD, getRole } from '../data/squadRoles'
import useSquad from '../hooks/useSquad'

function RoleCard({ role, onAdd, inSquad }) {
  const [level, setLevel] = useState('mid')
  const [hours, setHours] = useState('full')
  const price = linePrice({ roleId: role.id, level, hours })
  const [added, setAdded] = useState(false)

  const add = () => {
    onAdd(role.id, level, hours)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="card p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-white font-semibold">{role.label}</h4>
        {inSquad > 0 && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#e73103]/15 text-[#f58e1e] whitespace-nowrap">
            {inSquad} in squad
          </span>
        )}
      </div>
      <p className="text-white/50 text-sm leading-relaxed mb-4">{role.desc}</p>

      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06] mb-2" role="radiogroup" aria-label="Seniority">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            role="radio"
            aria-checked={level === l.id}
            title={l.desc}
            onClick={() => setLevel(l.id)}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${level === l.id ? 'bg-white text-[#111]' : 'text-white/55 hover:text-white'}`}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06] mb-4" role="radiogroup" aria-label="Hours">
        {HOURS.map((h) => (
          <button
            key={h.id}
            type="button"
            role="radio"
            aria-checked={hours === h.id}
            onClick={() => setHours(h.id)}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${hours === h.id ? 'bg-white text-[#111]' : 'text-white/55 hover:text-white'}`}
          >
            {h.label} <span className="font-normal opacity-60">· {h.sub}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3">
        <p className="leading-tight">
          <span className="text-white text-xl font-bold">{formatUSD(price)}</span>
          <span className="text-white/40 text-xs"> /month</span>
        </p>
        <button type="button" onClick={add} className="btn-primary px-4 py-2 text-xs">
          {added ? (
            <>
              <FiCheck className="w-3.5 h-3.5" /> Added
            </>
          ) : (
            <>
              <FiPlus className="w-3.5 h-3.5" /> Add to squad
            </>
          )}
        </button>
      </div>
    </div>
  )
}

function Checkout({ lines, total, onDone, onBack }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', start: '', notes: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const summary = lines
    .map((l) => {
      const r = getRole(l.roleId)
      const lv = LEVELS.find((x) => x.id === l.level)?.label
      const hr = HOURS.find((x) => x.id === l.hours)?.label
      return `• ${l.qty} × ${r?.label} (${lv}, ${hr}) — ${formatUSD(linePrice(l))}/mo`
    })
    .join('\n')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    const message = [
      'SQUAD INQUIRY (Build Your Squad)',
      '',
      summary,
      '',
      `Estimated total: ${formatUSD(total)}/month`,
      form.company && `Company: ${form.company}`,
      form.start && `Ideal start: ${form.start}`,
      form.notes && `Notes: ${form.notes}`,
    ]
      .filter(Boolean)
      .join('\n')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, service: 'Dedicated Team — Squad Inquiry', message }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Something went wrong.')
      setStatus('sent')
      onDone()
    } catch (err) {
      setStatus('idle')
      setError(err.message)
    }
  }

  if (status === 'sent') {
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
          <FiCheck className="w-7 h-7 text-white" />
        </div>
        <p className="text-white font-semibold text-lg mb-2">Your squad request is in!</p>
        <p className="text-white/55 text-sm leading-relaxed">
          We&apos;ll reply within one business day with matched, pre-vetted candidates for each role. Every placement starts with a two-week trial.
        </p>
      </div>
    )
  }

  const input = 'w-full rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-white/30 bg-white/[0.04] border border-white/10 focus:border-[#f58e1e] focus:outline-none'
  return (
    <form onSubmit={submit} className="space-y-3">
      <p className="text-white/55 text-xs leading-relaxed">No payment now. We&apos;ll confirm availability and send matched candidates for you to interview.</p>
      <input required className={input} placeholder="Your name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input required type="email" className={input} placeholder="Work email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className={input} placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
      <select className={input} value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })}>
        <option value="">When do you want to start?</option>
        <option>As soon as possible</option>
        <option>Within 2 weeks</option>
        <option>Within a month</option>
        <option>Just exploring</option>
      </select>
      <textarea rows={3} className={input} placeholder="Tools, time zone, anything we should know" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      {error && <p className="text-red-400 text-xs">{error}</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-3 text-sm disabled:opacity-60">
        <FiSend className="w-4 h-4" /> {status === 'sending' ? 'Sending…' : 'Send Squad Inquiry'}
      </button>
      <button type="button" onClick={onBack} className="w-full text-xs text-white/50 hover:text-white">
        ← Keep building
      </button>
    </form>
  )
}

export default function SquadBuilder() {
  const { lines, count, add, update, remove, clear } = useSquad()
  const [group, setGroup] = useState(ROLE_GROUPS[0])
  const [checkingOut, setCheckingOut] = useState(false)
  const [sentLines, setSentLines] = useState(null)

  const total = useMemo(() => lines.reduce((n, l) => n + linePrice(l), 0), [lines])
  const qtyByRole = useMemo(() => lines.reduce((m, l) => ({ ...m, [l.roleId]: (m[l.roleId] || 0) + l.qty }), {}), [lines])
  const roles = squadRoles.filter((r) => r.group === group)

  const shownLines = sentLines || lines
  const shownTotal = sentLines ? sentLines.reduce((n, l) => n + linePrice(l), 0) : total

  return (
    <section id="build-your-squad" className="py-20 scroll-mt-24" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="w-full max-w-[78rem] mx-auto px-4">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow mb-4">Build Your Squad</p>
          <h2 className="section-title">
            Pick Your People. <span className="brand-text">See the Price.</span>
          </h2>
          <p className="section-copy mt-4">
            Add the roles you need, choose seniority and hours, and watch your monthly cost update. Keep browsing, your squad is saved. When you&apos;re ready, assemble it and we&apos;ll send matched candidates.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* Role picker */}
          <div>
            <div className="flex flex-wrap gap-2 mb-6" role="tablist">
              {ROLE_GROUPS.map((g) => (
                <button
                  key={g}
                  role="tab"
                  aria-selected={group === g}
                  onClick={() => setGroup(g)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                    group === g ? 'text-white border-transparent' : 'text-white/60 border-white/10 hover:text-white'
                  }`}
                  style={group === g ? { background: 'linear-gradient(135deg, #e73103, #f58e1e)' } : undefined}
                >
                  {g}
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {roles.map((r) => (
                <RoleCard key={r.id} role={r} onAdd={add} inSquad={qtyByRole[r.id] || 0} />
              ))}
            </div>
            <p className="text-white/35 text-xs mt-5">
              Prices are indicative monthly rates per person. Final rates are confirmed after a short call. Every hire starts with a two-week trial and can be swapped within 48 hours.
            </p>
          </div>

          {/* Squad summary / cart */}
          <aside className="lg:sticky lg:top-32 rounded-3xl border border-white/10 overflow-hidden" style={{ background: 'rgba(14,14,14,0.9)' }}>
            <div className="h-1" style={{ background: 'linear-gradient(90deg, #e73103, #f58e1e)' }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <p className="flex items-center gap-2 text-white font-semibold">
                  <FiShoppingBag className="w-4 h-4 text-[#f58e1e]" /> Your Squad
                  <span className="px-2 py-0.5 rounded-full text-xs bg-white/10 text-white/70">{sentLines ? sentLines.reduce((n, l) => n + l.qty, 0) : count}</span>
                </p>
                {lines.length > 0 && !checkingOut && (
                  <button onClick={clear} className="text-xs text-white/40 hover:text-white">
                    Clear
                  </button>
                )}
              </div>

              {shownLines.length === 0 ? (
                <div className="text-center py-8">
                  <FiUsers className="w-8 h-8 mx-auto text-white/20 mb-3" />
                  <p className="text-white/50 text-sm">No one in your squad yet.</p>
                  <p className="text-white/35 text-xs mt-1">Add roles from the left to get started.</p>
                </div>
              ) : (
                <ul className="space-y-3 mb-5 max-h-[320px] overflow-y-auto pr-1">
                  {shownLines.map((l) => {
                    const r = getRole(l.roleId)
                    return (
                      <li key={l.key} className="rounded-xl p-3 border border-white/[0.06] bg-white/[0.02]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-white text-sm font-semibold truncate">{r?.label}</p>
                            {checkingOut || sentLines ? (
                              <p className="text-white/45 text-xs">
                                {LEVELS.find((x) => x.id === l.level)?.label} · {HOURS.find((x) => x.id === l.hours)?.label}
                              </p>
                            ) : (
                              <div className="flex gap-1.5 mt-1.5">
                                <select
                                  aria-label="Seniority"
                                  value={l.level}
                                  onChange={(e) => update(l.key, { level: e.target.value })}
                                  className="text-[11px] rounded-md px-1.5 py-1 bg-white/[0.06] text-white/80 border border-white/10"
                                >
                                  {LEVELS.map((x) => (
                                    <option key={x.id} value={x.id} className="text-black">{x.label}</option>
                                  ))}
                                </select>
                                <select
                                  aria-label="Hours"
                                  value={l.hours}
                                  onChange={(e) => update(l.key, { hours: e.target.value })}
                                  className="text-[11px] rounded-md px-1.5 py-1 bg-white/[0.06] text-white/80 border border-white/10"
                                >
                                  {HOURS.map((x) => (
                                    <option key={x.id} value={x.id} className="text-black">{x.label}</option>
                                  ))}
                                </select>
                              </div>
                            )}
                          </div>
                          <p className="text-white text-sm font-semibold whitespace-nowrap">{formatUSD(linePrice(l))}</p>
                        </div>
                        {!checkingOut && !sentLines && (
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <button aria-label="Remove one" onClick={() => update(l.key, { qty: l.qty - 1 })} className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/[0.06] text-white/70 hover:text-white">
                                <FiMinus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-sm text-white">{l.qty}</span>
                              <button aria-label="Add one" onClick={() => update(l.key, { qty: l.qty + 1 })} className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/[0.06] text-white/70 hover:text-white">
                                <FiPlus className="w-3 h-3" />
                              </button>
                            </div>
                            <button aria-label={`Remove ${r?.label}`} onClick={() => remove(l.key)} className="text-white/35 hover:text-red-400">
                              <FiTrash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}

              {shownLines.length > 0 && (
                <div className="flex items-end justify-between py-4 mb-4 border-y border-white/[0.06]">
                  <span className="text-white/55 text-sm">Estimated monthly</span>
                  <span className="text-2xl font-bold text-white">{formatUSD(shownTotal)}</span>
                </div>
              )}

              {checkingOut || sentLines ? (
                <Checkout
                  lines={shownLines}
                  total={shownTotal}
                  onDone={() => {
                    setSentLines(lines)
                    clear()
                  }}
                  onBack={() => setCheckingOut(false)}
                />
              ) : (
                <>
                  <button
                    type="button"
                    disabled={lines.length === 0}
                    onClick={() => setCheckingOut(true)}
                    className="btn-primary w-full py-3 text-sm disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Assemble My Squad <FiArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-white/35 text-[11px] text-center mt-3">Sends an inquiry. No payment, no commitment.</p>
                  <Link href="/portfolio" className="block text-center text-xs text-white/50 hover:text-white mt-3">
                    Keep browsing, your squad is saved →
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
