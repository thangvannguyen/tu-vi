/* Lưu cục bộ (localStorage, khóa "tvhd.*") + hook React để tự cập nhật khi đổi */
import { useSyncExternalStore } from 'react'

const KEY = (k: string) => 'tvhd.' + k
const listeners = new Set<() => void>()
const cache = new Map<string, unknown>()

export function getItem<T>(k: string, d: T): T {
  if (cache.has(k)) return cache.get(k) as T
  let v: T = d
  try { const raw = localStorage.getItem(KEY(k)); if (raw) v = JSON.parse(raw) } catch { /* bỏ qua */ }
  cache.set(k, v)
  return v
}
export function setItem<T>(k: string, v: T) {
  cache.set(k, v)
  try { localStorage.setItem(KEY(k), JSON.stringify(v)) } catch { /* chế độ riêng tư */ }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }

export function useStored<T>(k: string, d: T): T {
  return useSyncExternalStore(subscribe, () => getItem(k, d), () => d)
}

/* ---------- Tiến độ học ---------- */
export interface LessonState { done?: boolean; at?: number }
export type Progress = Record<string, Record<string, LessonState>>
const EMPTY: Progress = {}

export const getProgress = () => getItem<Progress>('progress', EMPTY)
export const useProgress = () => useStored<Progress>('progress', EMPTY)

export function setLesson(cid: string, lid: string, patch: LessonState) {
  const p = { ...getProgress() }
  p[cid] = { ...(p[cid] || {}), [lid]: { ...((p[cid] || {})[lid] || {}), ...patch, at: Date.now() } }
  setItem('progress', p)
}
export function resetCourse(cid: string) {
  const p = { ...getProgress() }
  delete p[cid]
  setItem('progress', p)
}

export interface LastLesson { c: string; l: string }
export const useLast = () => useStored<LastLesson | null>('last', null)
export const setLast = (v: LastLesson) => setItem('last', v)
