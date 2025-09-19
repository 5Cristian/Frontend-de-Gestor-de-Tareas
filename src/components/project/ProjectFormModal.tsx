import { useRef, useState } from 'react'
import Modal from '../common/Modal'
import Input from '../common/Input'
import Button from '../common/Button'

type Props = { open: boolean; onClose: () => void; onSubmit: (name: string, dueDate?: string) => void }

export default function ProjectFormModal({ open, onClose, onSubmit }: Props) {
  const [name, setName] = useState('')
  const [due, setDue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <Modal open={open} onClose={onClose} title="Nuevo Proyecto" initialFocusRef={inputRef}>
      <form onSubmit={(e)=>{e.preventDefault(); if(name.trim()){ onSubmit(name.trim(), due ? new Date(due).toISOString() : undefined); setName(''); setDue(''); onClose(); }}}>
        <label className="block mb-2 text-sm">Nombre del proyecto</label>
        <Input ref={inputRef} value={name} onChange={e=>setName(e.currentTarget.value)} placeholder="Ej. Plataforma Kanban" />
        <label className="block mt-4 mb-2 text-sm">Fecha límite (opcional)</label>
        <Input type="date" value={due} onChange={e=>setDue(e.currentTarget.value)} aria-label="Fecha límite" />
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="px-3 py-2 rounded-md border" onClick={onClose}>Cancelar</button>
          <Button type="submit">Crear</Button>
        </div>
      </form>
    </Modal>
  )
}
