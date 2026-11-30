import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import './header.css'

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = (
        <>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Меню
            </NavLink>
            <NavLink to="/track" onClick={() => setMenuOpen(false)}>
                Отследить заказ
            </NavLink>
        </>
    )

    return (
        <header className="app-header">
            <div className="app-header__inner">
                <Link to="/" className="app-header__logo">
                    🍕 Пиццерия
                </Link>

                {/* Десктопная навигация (на мобильном скрыта медиазапросом) */}
                <nav className="app-header__nav">{navLinks}</nav>

                {/* Кнопка бургер-меню — видна только на экранах ≤768px */}
                <button
                    type="button"
                    className="app-header__burger"
                    aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Выпадающая панель бургер-меню с теми же пунктами */}
            {menuOpen && <nav className="app-header__mobile-nav">{navLinks}</nav>}
        </header>
    )
}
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
      { path: '/track', element: <TrackOrderPage/> }
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
