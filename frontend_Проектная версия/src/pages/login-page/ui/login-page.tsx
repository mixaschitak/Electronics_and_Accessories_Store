import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { useLoginMutation, useRegisterMutation, setCredentials } from '@/entities/user'

import { baseApi } from '@/shared/api'
import { getErrorMessage, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, TextInput } from '@/shared/ui'

import './login-page.css'

type Mode = 'login' | 'register'

export function LoginPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const token = useAppSelector((state) => state.auth.token)

    const [mode, setMode] = useState<Mode>('login')
    const [login, { isLoading: loginLoading, error: loginError }] = useLoginMutation()
    const [register, { isLoading: registerLoading, error: registerError }] = useRegisterMutation()

    const busy = loginLoading || registerLoading
    const error = mode === 'login' ? loginError : registerError

    // Уже вошли — на этой странице делать нечего.
    if (token) return <Navigate to="/" replace />

    const submit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const form = new FormData(event.currentTarget)
        const password = String(form.get('password') ?? '')

        try {
            const data =
                mode === 'login'
                    ? await login({
                          login: String(form.get('login') ?? '').trim(),
                          password,
                      }).unwrap()
                    : await register({
                          name: String(form.get('name') ?? '').trim(),
                          email: String(form.get('email') ?? '').trim(),
                          phone: String(form.get('phone') ?? '').trim(),
                          password,
                      }).unwrap()

            dispatch(baseApi.util.resetApiState())
            dispatch(setCredentials(data.token))
            navigate('/', { replace: true })
        } catch {
            // Текст ошибки показываем из состояния мутации ниже.
        }
    }

    return (
        <div className="login-page">
            <div className="login-page__card">
                <Link className="login-page__back" to="/">
                    ← Вернуться в магазин
                </Link>

                <div className="login-page__logo">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M13.4 2 4.5 13.4h5.7L9.9 22l9.6-11.9h-5.9L13.4 2Z" fill="currentColor" />
                    </svg>
                </div>
                <h1 className="login-page__title">
                    {mode === 'login' ? 'Вход в аккаунт' : 'Регистрация'}
                </h1>

                <form className="login-page__form" onSubmit={submit}>
                    {mode === 'register' && (
                        <TextInput name="name" label="Ваше имя" placeholder="Введите имя" autoComplete="name" required />
                    )}

                    <TextInput
                        name={mode === 'login' ? 'login' : 'email'}
                        type={mode === 'login' ? 'text' : 'email'}
                        label={mode === 'login' ? 'Почта или телефон' : 'Почта'}
                        placeholder={mode === 'login' ? 'Введите почту или телефон' : 'Введите почту'}
                        autoComplete="username"
                        required
                    />

                    {mode === 'register' && (
                        <TextInput
                            name="phone"
                            type="tel"
                            label="Телефон"
                            placeholder="+7 (___) ___-__-__"
                            autoComplete="tel"
                            required
                        />
                    )}

                    <TextInput
                        name="password"
                        type="password"
                        label="Пароль"
                        placeholder="Введите пароль"
                        minLength={4}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        required
                    />

                    {error && <p className="login-page__error">{getErrorMessage(error)}</p>}

                    <Button type="submit" disabled={busy}>
                        {busy ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
                    </Button>
                </form>

                <button
                    type="button"
                    className="login-page__switch"
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                >
                    {mode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
                </button>

                {mode === 'login' && <p className="login-page__hint">Демо-доступ: demo@amarket.ru / demo1234</p>}
            </div>
        </div>
    )
}
