import { useState } from 'react'
export default function ColumnHeader({ name, onRename, onAddTask, onDelete }:{ name:string; onRename:(n:string)=>void; onAddTask:()=>void; onDelete:()=>void }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(name)
  return (
    <div className="flex items-center justify-between gap-2">
      {editing ? (
        <form onSubmit={(e)=>{e.preventDefault(); if(value.trim()){ onRename(value.trim()); setEditing(false)} }} className="flex-1">
          <input className="bg-transparent font-semibold outline-none border-b border-dashed border-zinc-400 w-full" value={value} onChange={e=>setValue(e.currentTarget.value)} onBlur={()=>setEditing(false)} autoFocus />
        </form>
      ) : (
        <h3 className="font-semibold" role="heading" aria-level={2} onDoubleClick={()=>setEditing(true)}>{name}</h3>
      )}
      <div className="flex items-center gap-2">
        <button className="text-sm px-2 py-1 rounded-md border" onClick={onAddTask} aria-label="Agregar tarea">+ Tarea</button>
        <button className="text-sm px-2 py-1 rounded-md border" onClick={onDelete} aria-label="Eliminar columna">🗑</button>
      </div>
    </div>
  )
}
