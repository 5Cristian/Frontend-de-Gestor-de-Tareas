import { createBrowserRouter } from 'react-router-dom'
import ProjectsPage from '../pages/ProjectsPage'
import BoardPage from '../pages/BoardPage'

export const router = createBrowserRouter([
  { path: '/', element: <ProjectsPage /> },
  { path: '/projects/:id', element: <BoardPage /> },
])
