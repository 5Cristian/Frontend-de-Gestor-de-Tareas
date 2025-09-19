import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import ProjectsPage from '../pages/ProjectsPage'
import BoardPage from '../pages/BoardPage'

test('ProjectsPage renders', () => {
  const router = createMemoryRouter([{ path: '/', element: <ProjectsPage /> }], { initialEntries: ['/'] })
  render(<RouterProvider router={router} />)
  expect(screen.getByText(/Proyectos/i)).toBeInTheDocument()
})

test('BoardPage renders with existing project', () => {
  const router = createMemoryRouter([{ path: '/projects/:id', element: <BoardPage /> }], { initialEntries: ['/projects/p1'] })
  render(<RouterProvider router={router} />)
  expect(screen.getByText(/Proyecto Demo/i)).toBeInTheDocument()
})
