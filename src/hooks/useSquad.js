'use client'

// The visitor's squad ("cart") — persisted in localStorage so they can keep
// browsing the site and come back to check out. Syncs across components/tabs.
import { useCallback, useEffect, useState } from 'react'

const KEY = 'squadtech.squad.v1'
const EVENT = 'squad:change'

function read() {
  if (typeof window === 'undefined') return []
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

function write(lines) {
  window.localStorage.setItem(KEY, JSON.stringify(lines))
  window.dispatchEvent(new Event(EVENT))
}

export default function useSquad() {
  const [lines, setLines] = useState([])

  useEffect(() => {
    const sync = () => setLines(read())
    sync()
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const add = useCallback((roleId, level = 'mid', hours = 'full') => {
    const cur = read()
    const hit = cur.find((l) => l.roleId === roleId && l.level === level && l.hours === hours)
    if (hit) hit.qty += 1
    else cur.push({ key: `${roleId}-${level}-${hours}-${Date.now()}`, roleId, level, hours, qty: 1 })
    write(cur)
  }, [])

  const update = useCallback((key, patch) => {
    write(read().map((l) => (l.key === key ? { ...l, ...patch } : l)).filter((l) => l.qty > 0))
  }, [])

  const remove = useCallback((key) => write(read().filter((l) => l.key !== key)), [])
  const clear = useCallback(() => write([]), [])

  const count = lines.reduce((n, l) => n + l.qty, 0)
  return { lines, count, add, update, remove, clear }
}
