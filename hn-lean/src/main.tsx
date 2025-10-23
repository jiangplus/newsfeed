import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import { StoriesPage } from './routes/StoriesPage.tsx'
import { SearchPage } from './routes/SearchPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <StoriesPage type="top" /> },
      { path: 'new', element: <StoriesPage type="new" /> },
      { path: 'show', element: <StoriesPage type="show" /> },
      { path: 'ask', element: <StoriesPage type="ask" /> },
      { path: 'jobs', element: <StoriesPage type="jobs" /> },
      { path: 'search', element: <SearchPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
