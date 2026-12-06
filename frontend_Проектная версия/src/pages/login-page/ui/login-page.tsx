import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { useLoginMutation, setCredentials } from '@/entities/user'

import { baseApi } from '@/shared/api'
import { getErrorMessage, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, TextInput } from '@/shared/ui'

import './login-page.css'

export function LoginPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const token = useAppSelector((state) => state.auth.token)

    const [loginValue, setLoginValue] = useState('')
    const [password, setPassword] = useState('')
    const [login, { isLoading, error }] = useLoginMutation()

    if (token) return <Navigate to="/" replace />

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        try {
            const data = await login({ login: loginValue.trim(), password }).unwrap()
            dispatch(baseApi.util.resetApiState())
            dispatch(setCredentials(data.token))
            navigate('/', { replace: true })
        } catch {
        }
    }

    return (
        <div className="login-page">
            <div className="login-page__card">
                <h1 className="login-page__title">Вход</h1>

                <form className="login-page__form" onSubmit={handleSubmit}>
                    <TextInput
                        label="Почта или телефон"
                        value={loginValue}
                        onChange={(event) => setLoginValue(event.target.value)}
                        placeholder="Введите почту или телефон"
                        autoComplete="username"
                        required
                    />
                    <TextInput
                        label="Пароль"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Введите пароль"
                        autoComplete="current-password"
                        required
                    />

                    {error && <p className="login-page__error">{getErrorMessage(error)}</p>}

                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? 'Входим…' : 'Войти'}
                    </Button>
                </form>

                <p className="login-page__hint">
                    Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
                </p>
                <p className="login-page__hint">Демо-доступ: demo@amarket.ru / demo1234</p>
            </div>
        </div>
    )
}
