# Gestor de Tareas (KanbanFlow - Frontend Only)

Gestor de tareas estilo **Kanban** (similar a Trello/Jira), construido **100% frontend** con:

- ⚛️ **React + TypeScript + Vite**
- 🎨 **Tailwind CSS** (diseño limpio y responsivo)
- 🖱️ **@dnd-kit** para drag & drop en tareas y columnas
- 💾 **localStorage** para persistencia de datos
- 🧪 **Vitest + React Testing Library** para pruebas

---

## ✨ Funcionalidades implementadas
- **Creación y gestión de proyectos** con fecha límite.
- **Badges dinámicos** (Faltan X días, Vence hoy, Vencido) según `dueDate`.
- **Recordatorios automáticos** en la portada para proyectos que vencen en ≤ 3 días.
- **Vista de progreso por proyecto**: barra que muestra porcentaje de tareas completadas.
- **Tablero Kanban por proyecto** con columnas dinámicas:
  - Pendiente, En Proceso, Completado (por defecto).
  - Posibilidad de renombrar, eliminar y reordenar columnas.
- **Gestión de tareas**:
  - Crear, actualizar, mover y eliminar tareas.
  - Arrastrar y soltar entre columnas con feedback visual.
  - Orden automático dentro de la columna.
- **Modo claro/oscuro** persistente.
- **Persistencia** completa en `localStorage` para mantener datos tras recargar.

---

## 🚀 Scripts disponibles
```bash
# Instalar dependencias
npm i

# Levantar servidor de desarrollo
npm run dev


# Generar build de producción
npm run build
