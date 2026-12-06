import { Outlet } from 'react-router-dom'

import { CartPanel } from '@/widgets/cart-panel'
import { ComparisonPanel } from '@/widgets/comparison-panel'
import { FavoritesPanel } from '@/widgets/favorites-panel'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'
import { Toast } from '@/widgets/toast'

import './layout.css'

export function Layout() {
    return (
        <div className="layout">
            <Header />
            <main className="layout__content">
                <Outlet />
            </main>
            <Footer />

            {/* Панели живут в layout, чтобы открываться с любой страницы */}
            <CartPanel />
            <FavoritesPanel />
            <ComparisonPanel />
            <Toast />
        </div>
    )
}
