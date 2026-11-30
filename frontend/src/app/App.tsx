import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { MenuPage } from '@/pages/menu-page'
import { Layout } from '@/app/layout'

import './App.css'
import { TrackOrderPage } from '@/pages/track-order-page'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <MenuPage /> },
      { path: '/track', element: <TrackOrderPage /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
