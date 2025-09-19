import { PropsWithChildren, useEffect, useState } from 'react'
import { STORAGE_KEYS, loadJSON, saveJSON } from '../lib/storage'

export default function Providers({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState(() => loadJSON<string>(STORAGE_KEYS.THEME) ?? 'light')
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    saveJSON(STORAGE_KEYS.THEME, theme)
  }, [theme])
  return (
    <div className="min-h-screen">
      <header className="relative flex items-center justify-center p-4 border-b border-zinc-200 dark:border-zinc-800">
  <h1 className="text-6xl font-bold">Gestor de Tareas</h1>
  <button
    className="absolute right-4 px-3 py-1 rounded-md border border-zinc-300 dark:border-zinc-700"
    onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
    aria-label="Cambiar tema"
  >
    {theme === 'dark' ? '🌙 Oscuro' : '☀️ Claro'}
  </button>
</header>
      {children}
    </div>
  )
}
