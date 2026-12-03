import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../entities/user/model/ui/auth.tsx'

type Mode = 'login' | 'register'

export function LoginPage() {
  const { user, ready, login, register } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<Mode>('login')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (ready && user) return <Navigate to="/" replace />

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      if (mode === 'login') {
        await login(String(form.get('login') ?? '').trim(), String(form.get('password') ?? ''))
      } else {
        await register({
          name: String(form.get('name') ?? '').trim(),
          email: String(form.get('email') ?? '').trim(),
          phone: String(form.get('phone') ?? '').trim(),
          password: String(form.get('password') ?? ''),
        })
      }
      navigate('/', { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Не удалось выполнить вход')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link className="auth-back" to="/">← Вернуться в магазин</Link>

        <h1>{mode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}</h1>

        <div className="auth-logo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 2 4.5 13.4h5.7L9.9 22l9.6-11.9h-5.9L13.4 2Z" fill="currentColor" /></svg>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === 'register' && (
            <label className="auth-field">
              <span>Ваше имя:</span>
              <input name="name" placeholder="Введите имя" required autoComplete="name" />
            </label>
          )}

          <label className="auth-field">
            <span>{mode === 'login' ? 'Ваша почта:' : 'Ваша почта:'}</span>
            <input
              name={mode === 'login' ? 'login' : 'email'}
              type={mode === 'login' ? 'text' : 'email'}
              placeholder={mode === 'login' ? 'Введите почту или телефон' : 'Введите почту'}
              required
              autoComplete="username"
            />
          </label>

          {mode === 'register' && (
            <label className="auth-field">
              <span>Ваш телефон:</span>
              <input name="phone" placeholder="Введите телефон" required autoComplete="tel" />
            </label>
          )}

          <label className="auth-field">
            <span>Ваш пароль:</span>
            <input
              name="password"
              type="password"
              placeholder="Введите пароль"
              required
              minLength={4}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit" disabled={busy}>
            {busy ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <button
          type="button"
          className="auth-switch"
          onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
        >
          {mode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
        </button>

        {mode === 'login' && (
          <p className="auth-hint">Демо-доступ: demo@amarket.ru / demo1234</p>
        )}
      </div>
    </div>
  )
}
