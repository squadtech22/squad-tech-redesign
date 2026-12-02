'use client'

import { useEffect, useRef } from 'react'

// Site-wide custom cursor: a dot that follows the pointer exactly and a ring
// that trails behind it.
//  - Over links/buttons the ring grows.
//  - Over an element with data-cursor="View" the ring becomes a filled bubble
//    showing that word.
//  - Over text fields the custom cursor hides so the native I-beam shows.
//  - Elements with data-magnetic drift toward the pointer.
// Only runs with a precise pointer (mouse/trackpad) and without reduced motion;
// otherwise the native cursor is left alone.

const INTERACTIVE = 'a, button, [role="button"], label, select, summary, [data-cursor]'
const TEXT_FIELD = 'input, textarea, [contenteditable="true"]'
const MAGNET_STRENGTH = 0.3

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduce.matches) return

    const root = document.documentElement
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    root.classList.add('has-custom-cursor')

    let mx = -100, my = -100, rx = -100, ry = -100
    let shown = false
    let magnet = null
    let raf

    const setState = (target) => {
      const field = target.closest?.(TEXT_FIELD)
      const hit = !field && target.closest?.(INTERACTIVE)
      const text = hit?.getAttribute?.('data-cursor')
      ring.classList.toggle('is-hidden', !!field)
      dot.classList.toggle('is-hidden', !!field)
      ring.classList.toggle('is-hover', !!hit && !text)
      ring.classList.toggle('is-label', !!text)
      dot.classList.toggle('is-label', !!text)
      label.textContent = text || ''
    }

    const releaseMagnet = () => {
      if (magnet) magnet.style.translate = ''
      magnet = null
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (!shown) {
        shown = true
        rx = mx
        ry = my
        root.classList.add('cursor-visible')
      }

      const m = e.target.closest?.('[data-magnetic]')
      if (m !== magnet) releaseMagnet()
      if (m) {
        magnet = m
        const r = m.getBoundingClientRect()
        const dx = (mx - (r.left + r.width / 2)) * MAGNET_STRENGTH
        const dy = (my - (r.top + r.height / 2)) * MAGNET_STRENGTH
        m.style.translate = `${dx}px ${dy}px`
      }
    }

    const onOver = (e) => setState(e.target)
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')
    const onLeaveWindow = () => {
      shown = false
      root.classList.remove('cursor-visible')
      releaseMagnet()
    }

    const tick = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeaveWindow)

    return () => {
      cancelAnimationFrame(raf)
      releaseMagnet()
      root.classList.remove('has-custom-cursor', 'cursor-visible')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
    }
  }, [])

  return (
    <div aria-hidden="true" className="custom-cursor">
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-ring-shape">
          <span className="cursor-label">
            <span ref={labelRef} />
            <svg className="cursor-arrow" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
        </span>
      </div>
      <div ref={dotRef} className="cursor-dot"><span /></div>
    </div>
  )
}
