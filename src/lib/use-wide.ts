import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(min-width: 1024px)')
const watch = (f: () => void) => { query.addEventListener('change', f); return () => query.removeEventListener('change', f) }
/** Màn hình rộng từ mốc lg của Tailwind */
export const useWide = () => useSyncExternalStore(watch, () => query.matches)
