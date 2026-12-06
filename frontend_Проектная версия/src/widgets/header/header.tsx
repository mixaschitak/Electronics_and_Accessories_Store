import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { skipToken } from '@reduxjs/toolkit/query'
import { logout, useGetMeQuery } from '@/entities/user'

import { baseApi } from '@/shared/api'
import { openPanel, setSearch } from '@/app/model'
import { useAppDispatch, useAppSelector } from '@/shared/lib'

import { CartIcon, CompareIcon, HeartIcon, LogoutIcon, SearchIcon } from '@/shared/ui/icons'

import './header.css'

// Две первые буквы имени — для аватара без картинки.
const initials = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('')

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
                    <span className="app-header__logo-mark">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M13.4 2 4.5 13.4h5.7L9.9 22l9.6-11.9h-5.9L13.4 2Z" fill="currentColor" />
                        </svg>
                    </span>
                    <span>
                        <b>А-маркет</b>
                        <small>техника и аксессуары</small>
                    </span>
                </Link>

                <label className="app-header__search">
                    <SearchIcon />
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
                        <HeartIcon />
                        {favoritesCount > 0 && <span className="app-header__badge">{favoritesCount}</span>}
                    </button>
                    <button
                        type="button"
                        className="app-header__icon"
                        onClick={() => dispatch(openPanel('compare'))}
                        aria-label="Сравнение"
                        title="Сравнение"
                    >
                        <CompareIcon />
                        {compareCount > 0 && <span className="app-header__badge app-header__badge--muted">{compareCount}</span>}
                    </button>
                    <button
                        type="button"
                        className="app-header__cart"
                        onClick={() => dispatch(openPanel('cart'))}
                        aria-label="Корзина"
                    >
                        <CartIcon />
                        <span>Корзина</span>
                        {cartCount > 0 && <span className="app-header__badge app-header__badge--solid">{cartCount}</span>}
                    </button>

                    {token && user ? (
                        <div className="app-header__user">
                            <span className="app-header__avatar">{initials(user.name) || 'A'}</span>
                            <span className="app-header__name">{user.name.split(' ')[0]}</span>
                            <button
                                type="button"
                                className="app-header__logout"
                                onClick={handleLogout}
                                title="Выйти"
                                aria-label="Выйти"
                            >
                                <LogoutIcon />
                            </button>
                        </div>
                    ) : (
                        <Link className="app-header__avatar app-header__avatar--guest" to="/login" title="Войти в аккаунт">
                            A+
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}
