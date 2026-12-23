/* Sáng / tối: lưu ở "tvhd.theme", mặc định theo hệ điều hành */
import { getItem, setItem, useStored } from './store'

export type Theme = 'light' | 'dark'

function systemTheme(): Theme {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function applyTheme(t: Theme) {
  document.documentElement.classList.toggle('dark', t === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0f0e0d' : '#fbfaf8')
}
export function initTheme() { applyTheme(getItem<Theme | null>('theme', null) || systemTheme()) }

export function useTheme() {
  const saved = useStored<Theme | null>('theme', null)
  const theme: Theme = saved || systemTheme()
  return {
    theme,
    setTheme: (t: Theme) => { setItem('theme', t); applyTheme(t) },
    toggle: () => { const t: Theme = theme === 'dark' ? 'light' : 'dark'; setItem('theme', t); applyTheme(t) },
  }
}
