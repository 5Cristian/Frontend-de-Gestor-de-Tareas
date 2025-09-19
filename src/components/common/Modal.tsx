import { PropsWithChildren, useEffect, useRef } from 'react'

type Props = PropsWithChildren & {
  open: boolean; onClose: () => void; title?: string; initialFocusRef?: React.RefObject<HTMLElement>
}

export default function Modal({ open, onClose, title, children, initialFocusRef }: Props) {
  const backdropRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])
  useEffect(() => { if (open && initialFocusRef?.current) initialFocusRef.current.focus() }, [open, initialFocusRef])
  if (!open) return null
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50">
      <div ref={backdropRef} className="absolute inset-0 bg-black/40" onClick={(e) => { if (e.target === backdropRef.current) onClose() }} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800">
          {title && <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 font-medium">{title}</div>}
          <div className="p-4">{children}</div>
        </div>
      </div>
    </div>
  )
}
