import { useEffect, useRef, useState } from 'react'
import { loadJSON, saveJSON } from '../lib/storage'

export function usePersistedState<T>(key: string, initial: () => T, delay = 300) {
  const [state, setState] = useState<T>(() => loadJSON<T>(key) ?? initial())
  const timer = useRef<number | null>(null)
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { saveJSON(key, state) }, delay)
    return () => { if (timer.current) window.clearTimeout(timer.current) }
  }, [key, state, delay])
  return [state, setState] as const
}
//"Para mantener los datos aunque se recargue la página, 
// usé un hook llamado usePersistedState. Este guarda la información en localStorage con un pequeño retraso de 300ms para no saturar el navegador."