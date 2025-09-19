import { useRef } from 'react'
import Modal from './Modal'
import Button from './Button'
type Props = { open: boolean; onClose: () => void; onConfirm: () => void; title?: string; message?: string }
export default function ConfirmDialog({ open, onClose, onConfirm, title='Confirmar', message='¿Seguro?' }: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null)
  return (
    <Modal open={open} onClose={onClose} title={title} initialFocusRef={cancelRef}>
      <p className="mb-4">{message}</p>
      <div className="flex justify-end gap-2">
        <button ref={cancelRef} className="px-3 py-2 rounded-lg border" onClick={onClose}>Cancelar</button>
        <Button onClick={() => { onConfirm(); onClose(); }}>Aceptar</Button>
      </div>
    </Modal>
  )
}
