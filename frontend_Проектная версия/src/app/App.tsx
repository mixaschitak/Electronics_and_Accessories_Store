import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import { Layout } from '@/app/layout'
import { CatalogPage } from '@/pages/catalog-page'
import { LoginPage } from '@/pages/login-page'
import { RegisterPage } from '@/pages/register-page'

import './App.css'

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: '/', element: <CatalogPage /> },
            { path: '/login', element: <LoginPage /> },
            { path: '/register', element: <RegisterPage /> },
            { path: '*', element: <Navigate to="/" replace /> },
        ],
    },
])

export function App() {
    return <RouterProvider router={router} />
}

export default App
