import { useSyncExternalStore } from 'react'
import { NOTIFS } from './rpc'

/** Qué avisos ya leíste (en memoria; en producción, guardado en la cuenta). */
let read = new Set<string>(['n6', 'n7', 'n8', 'n9'])
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())
export const inbox = {
  isRead: (id: string) => read.has(id),
  markRead: (id: string) => { if (!read.has(id)) { read = new Set(read).add(id); emit() } },
  markAll: () => { read = new Set(NOTIFS.map((n) => n.id)); emit() },
}
export function useUnread() {
  return useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => read, () => read)
}
export const unreadCount = (r: Set<string>) => NOTIFS.filter((n) => !r.has(n.id)).length
