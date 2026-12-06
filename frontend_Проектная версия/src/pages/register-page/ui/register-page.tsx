import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { useRegisterMutation, setCredentials } from '@/entities/user'

import { baseApi } from '@/shared/api'
import { formatPhone, getErrorMessage, isPhoneComplete, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, TextInput } from '@/shared/ui'

import './register-page.css'

export function RegisterPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const token = useAppSelector((state) => state.auth.token)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [register, { isLoading, error }] = useRegisterMutation()

    if (token) return <Navigate to="/" replace />

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        try {
            const data = await register({ name, email, phone, password }).unwrap()
            dispatch(baseApi.util.resetApiState())
            dispatch(setCredentials(data.token))
            navigate('/', { replace: true })
        } catch {
        }
    }

    return (
        <div className="register-page">
            <div className="register-page__card">
                <h1 className="register-page__title">Регистрация</h1>

                <form className="register-page__form" onSubmit={handleSubmit}>
                    <TextInput
                        label="Имя"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Как к вам обращаться?"
                        autoComplete="name"
                        required
                    />
                    <TextInput
                        label="Почта"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Введите почту"
                        autoComplete="email"
                        required
                    />
                    <TextInput
                        label="Телефон"
                        type="tel"
                        value={phone}
                        onChange={(event) => setPhone(formatPhone(event.target.value))}
                        placeholder="+7 (___) ___-__-__"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                    />
                    {phone !== '' && !isPhoneComplete(phone) && (
                        <p className="register-page__error">Введите номер полностью</p>
                    )}
                    <TextInput
                        label="Пароль"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Введите пароль"
                        minLength={4}
                        autoComplete="new-password"
                        required
                    />

                    {error && <p className="register-page__error">{getErrorMessage(error)}</p>}

                    <Button type="submit" disabled={isLoading || !isPhoneComplete(phone)}>
                        {isLoading ? 'Регистрируем…' : 'Зарегистрироваться'}
                    </Button>
                </form>

                <p className="register-page__hint">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </div>
        </div>
    )
}
