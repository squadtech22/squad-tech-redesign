'use client'

// Site assistant (replaces the old Tawk.to chat): answers questions from the
// site's own services, prices, portfolio and FAQs via /api/assistant, links to
// the right pages, and can send an inquiry to the team from inside the chat.
import { Fragment, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FiMessageCircle, FiX, FiSend, FiZap } from 'react-icons/fi'

const STORAGE = 'squadtech.assistant.v1'
const GREETING = {
  ui: true,
  role: 'assistant',
  content: "Hi! I'm the Squad assistant. Ask me about services, prices or past work, or tell me what you're building and I'll point you to the right place.",
}
const SUGGESTIONS = [
  'How much does a website cost?',
  'Show me branding work',
  'I need a developer and a designer',
  'Can I see your work before paying?',
]

// Minimal, safe markdown: [text](url), **bold**, and "- " bullet lines
function renderInline(text, keyBase) {
  const parts = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let m
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    if (m[1]) {
      const href = m[2]
      const internal = href.startsWith('/')
      const safe = internal || /^https?:\/\//.test(href) || href.startsWith('mailto:')
      if (!safe) parts.push(m[1])
      else if (internal)
        parts.push(
          <Link key={`${keyBase}-${i++}`} href={href} className="font-semibold text-[#e73103] underline underline-offset-2">
            {m[1]}
          </Link>,
        )
      else
        parts.push(
          <a key={`${keyBase}-${i++}`} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#e73103] underline underline-offset-2">
            {m[1]}
          </a>,
        )
    } else if (m[3]) {
      parts.push(<strong key={`${keyBase}-${i++}`}>{m[3]}</strong>)
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function Markdown({ text }) {
  const lines = text.split('\n')
  const out = []
  let list = []
  const flush = (k) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${k}`} className="list-disc pl-4 space-y-0.5 my-1">
          {list.map((l, j) => (
            <li key={j}>{renderInline(l, `li-${k}-${j}`)}</li>
          ))}
        </ul>,
      )
      list = []
    }
  }
  lines.forEach((line, k) => {
    const b = line.match(/^\s*[-*•]\s+(.*)/)
    if (b) return list.push(b[1])
    flush(k)
    if (line.trim()) out.push(<p key={`p-${k}`} className="my-1">{renderInline(line, `p-${k}`)}</p>)
  })
  flush('end')
  return <>{out}</>
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  const loaded = useRef(false)

  // Restore this tab's conversation the first time the panel opens
  const toggle = () => {
    if (!loaded.current) {
      loaded.current = true
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE) || 'null')
        if (Array.isArray(saved) && saved.length) setMessages(saved)
      } catch {
        /* ignore corrupt storage */
      }
    }
    setOpen((o) => !o)
  }

  // Other parts of the site (e.g. the Contact page "Let's Talk" card) can open
  // the assistant with: window.dispatchEvent(new Event('squad:open-assistant'))
  useEffect(() => {
    const onOpen = () => {
      if (!open) toggle()
    }
    window.addEventListener('squad:open-assistant', onOpen)
    return () => window.removeEventListener('squad:open-assistant', onOpen)
  })

  useEffect(() => {
    try {
      if (loaded.current) sessionStorage.setItem(STORAGE, JSON.stringify(messages.slice(-30)))
    } catch {
      /* storage full or blocked */
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const send = async (text) => {
    const q = (text ?? input).trim()
    if (!q || busy) return
    const next = [...messages, { role: 'user', content: q }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // The greeting is UI-only; the API wants the conversation to start with the visitor
        body: JSON.stringify({ messages: next.filter((m) => !m.ui) }),
      })
      const data = await res.json().catch(() => ({}))
      const reply = data.reply || data.error || 'Sorry, something went wrong. You can always [contact the team](/contact).'
      setMessages((m) => [...m, { role: 'assistant', content: reply }])
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: "I couldn't reach the server. Please try again, or [contact the team](/contact)." }])
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    setMessages([GREETING])
    sessionStorage.removeItem(STORAGE)
  }

  const onlyGreeting = messages.length === 1

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-[9999] w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_12px_36px_rgba(231,49,3,0.45)] hover:scale-105 transition-transform"
        style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
      >
        {open ? <FiX className="w-6 h-6" /> : <FiMessageCircle className="w-6 h-6" />}
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Squad assistant"
        className={`fixed z-[9999] bottom-24 right-5 w-[min(400px,calc(100vw-2.5rem))] h-[min(600px,calc(100vh-8rem))] flex flex-col rounded-3xl overflow-hidden bg-white text-[#111] shadow-2xl border border-black/10 origin-bottom-right transition-all duration-200 ${
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <header className="flex items-center gap-3 px-5 py-4 text-white" style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}>
          <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <FiZap className="w-4 h-4" />
          </span>
          <div className="flex-1 leading-tight">
            <p className="font-semibold text-sm">Squad Assistant</p>
            <p className="text-[11px] text-white/80">Answers instantly · can message the team for you</p>
          </div>
          {!onlyGreeting && (
            <button onClick={reset} className="text-[11px] font-semibold text-white/80 hover:text-white">
              New chat
            </button>
          )}
        </header>

        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#fbf6f0]">
          {messages.map((m, i) => (
            <Fragment key={i}>
              <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                    m.role === 'user' ? 'bg-[#111] text-white rounded-br-md' : 'bg-white border border-black/[0.06] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? m.content : <Markdown text={m.content} />}
                </div>
              </div>
            </Fragment>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="bg-white border border-black/[0.06] rounded-2xl rounded-bl-md px-4 py-3 flex gap-1" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="w-1.5 h-1.5 rounded-full bg-black/40 animate-bounce" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </div>
            </div>
          )}
          {onlyGreeting && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#e73103]/25 text-[#c2410c] hover:bg-[#e73103] hover:text-white transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            send()
          }}
          className="flex items-center gap-2 p-3 border-t border-black/[0.06] bg-white"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={2000}
            placeholder="Ask about services, prices, work…"
            aria-label="Message"
            className="flex-1 rounded-full px-4 py-2.5 text-sm bg-black/[0.04] focus:bg-white border border-transparent focus:border-[#e73103]/40 outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #e73103, #f58e1e)' }}
          >
            <FiSend className="w-4 h-4" />
          </button>
        </form>
      </div>
    </>
  )
}
