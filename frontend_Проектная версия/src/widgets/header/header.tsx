import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { skipToken } from '@reduxjs/toolkit/query'
import { logout, useGetMeQuery } from '@/entities/user'

import { baseApi } from '@/shared/api'
import { openPanel, setSearch } from '@/app/model'
import { useAppDispatch, useAppSelector } from '@/shared/lib'

import './header.css'

export function Header() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const token = useAppSelector((state) => state.auth.token)
    const search = useAppSelector((state) => state.ui.search)
    const favoritesCount = useAppSelector((state) => state.favorites.items.length)
    const compareCount = useAppSelector((state) => state.compare.items.length)
    const cartCount = useAppSelector((state) =>
        state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
    )

    const { currentData: user, isError } = useGetMeQuery(token ? undefined : skipToken)

    // Токен мог протухнуть — тогда тихо разлогиниваемся.
    useEffect(() => {
        if (!token || !isError) return
        dispatch(logout())
        dispatch(baseApi.util.resetApiState())
    }, [token, isError, dispatch])

    const handleLogout = () => {
        dispatch(logout())
        dispatch(baseApi.util.resetApiState())
        navigate('/')
    }

    return (
        <header className="app-header">
            <div className="app-header__inner">
                <Link className="app-header__logo" to="/" aria-label="А-маркет — на главную">
                    <span className="app-header__logo-mark" aria-hidden="true">
                        🛒
                    </span>
                    <span>
                        <b>А-маркет</b>
                        <small>техника и аксессуары</small>
                    </span>
                </Link>

                <label className="app-header__search">
                    <span aria-hidden="true">🔍</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => dispatch(setSearch(event.target.value))}
                        placeholder="Поиск по каталогу"
                        aria-label="Поиск товаров"
                    />
                </label>

                <div className="app-header__actions">
                    <button
                        type="button"
                        className="app-header__icon"
                        onClick={() => dispatch(openPanel('favorites'))}
                        aria-label="Избранное"
                        title="Избранное"
                    >
                        <span aria-hidden="true">❤️</span>
                        {favoritesCount > 0 && <span>{favoritesCount}</span>}
                    </button>
                    <button
                        type="button"
                        className="app-header__icon"
                        onClick={() => dispatch(openPanel('compare'))}
                        aria-label="Сравнение"
                        title="Сравнение"
                    >
                        <span aria-hidden="true">⚖️</span>
                        {compareCount > 0 && <span>{compareCount}</span>}
                    </button>
                    <button
                        type="button"
                        className="app-header__cart"
                        onClick={() => dispatch(openPanel('cart'))}
                        aria-label="Корзина"
                    >
                        <span aria-hidden="true">🛒</span>
                        <span>Корзина{cartCount > 0 ? ` (${cartCount})` : ''}</span>
                    </button>

                    {token && user ? (
                        <div className="app-header__user">
                            <span className="app-header__name">👤 {user.name}</span>
                            <button
                                type="button"
                                className="app-header__logout"
                                onClick={handleLogout}
                                title="Выйти"
                            >
                                Выйти
                            </button>
                        </div>
                    ) : (
                        <Link className="app-header__login" to="/login">
                            Войти
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}
