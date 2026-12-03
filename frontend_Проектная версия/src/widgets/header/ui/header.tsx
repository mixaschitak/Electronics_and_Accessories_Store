import { Link } from 'react-router-dom'
import { useAuth } from '../../../entities/user/model/ui/auth.tsx'
import { useStore } from '../../../app/model/ui/store.tsx'
import { CartIcon, CompareIcon, HeartIcon, LogoutIcon, SearchIcon } from '../../../shared/ui/Icons.tsx'

type Props = {
  search: string
  onSearchChange: (value: string) => void
  onOpenFavorites: () => void
  onOpenCompare: () => void
  onOpenCart: () => void
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export function Header({ search, onSearchChange, onOpenFavorites, onOpenCompare, onOpenCart }: Props) {
  const { cartCount, favorites, compare } = useStore()
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="А-маркет — на главную">
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 2 4.5 13.4h5.7L9.9 22l9.6-11.9h-5.9L13.4 2Z" fill="currentColor" /></svg>
          </span>
          <span className="brand-text">
            <b>А-маркет</b>
            <small>техника и аксессуары</small>
          </span>
        </Link>

        <label className="search">
          <SearchIcon className="search-icon" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск"
            aria-label="Поиск товаров"
          />
        </label>

        <div className="header-actions">
          <button type="button" className="icon-action" onClick={onOpenFavorites} aria-label="Избранное" title="Избранное">
            <HeartIcon />
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </button>
          <button type="button" className="icon-action" onClick={onOpenCompare} aria-label="Сравнение" title="Сравнение">
            <CompareIcon />
            {compare.length > 0 && <span className="badge badge-muted">{compare.length}</span>}
          </button>
          <button type="button" className="cart-button" onClick={onOpenCart} aria-label="Корзина">
            <CartIcon />
            <span>Корзина</span>
            {cartCount > 0 && <span className="badge badge-solid">{cartCount}</span>}
          </button>

          {user ? (
            <div className="user-box">
              <span className="avatar">{initials(user.name) || 'A'}</span>
              <span className="user-name">{user.name.split(' ')[0]}</span>
              <button type="button" className="logout-button" onClick={logout} title="Выйти" aria-label="Выйти">
                <LogoutIcon />
              </button>
            </div>
          ) : (
            <Link className="avatar avatar-guest" to="/login" title="Войти в аккаунт">A+</Link>
          )}
        </div>
      </div>
    </header>
  )
}
