import { createContext, useCallback, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

type Toast = { id: number; kind?: 'success'|'error'|'info'; text: string }
const Ctx = createContext<{ push:(t:Omit<Toast,'id'>)=>void }>({ push: () => {} })

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Toast[]>([])
  const push = useCallback((t: Omit<Toast,'id'>) => {
    const id = Date.now()
    setList(s => [...s, { id, ...t }])
    setTimeout(() => setList(s => s.filter(x => x.id !== id)), 2200)
  }, [])
  return (
    <Ctx.Provider value={{ push }}>
      {children}
      {createPortal(
        <div className="fixed top-3 right-3 space-y-2 z-[9999]" aria-live="polite">
          {list.map(t => (
            <div key={t.id} className={`px-3 py-2 rounded-lg shadow text-sm
              ${t.kind==='error' ? 'bg-red-600 text-white' :
                t.kind==='success' ? 'bg-emerald-600 text-white' : 'bg-zinc-900 text-white'}`}>
              {t.text}
            </div>
          ))}
        </div>,
        document.body
      )}
    </Ctx.Provider>
  )
}
export const useToast = () => useContext(Ctx)
