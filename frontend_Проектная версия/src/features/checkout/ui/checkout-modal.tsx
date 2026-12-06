import { useEffect, useState, type FormEvent } from 'react'

import { skipToken } from '@reduxjs/toolkit/query'

import { clearCart } from '@/entities/cart'
import { useGetMeQuery } from '@/entities/user'

import { formatPrice, formatPhone, isPhoneComplete, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, Modal, TextInput } from '@/shared/ui'

import type { Order, PaymentMethod } from '../model/order.types'

import './checkout-modal.css'

interface CheckoutModalProps {
    onOrdered: (order: Order) => void
    onClose: () => void
}

export function CheckoutModal({ onOrdered, onClose }: CheckoutModalProps) {
    const dispatch = useAppDispatch()
    const items = useAppSelector((state) => state.cart.items)
    const token = useAppSelector((state) => state.auth.token)
    const { currentData: me } = useGetMeQuery(token ? undefined : skipToken)

    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [address, setAddress] = useState('')
    const [payment, setPayment] = useState<PaymentMethod>('card')

    // Если пользователь вошёл в аккаунт — подставляем его данные в форму.
    useEffect(() => {
        if (!me) return
        setName(me.name)
        setPhone(formatPhone(me.phone))
        setEmail(me.email)
    }, [me])

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault()

        const order: Order = {
            id: Math.floor(Date.now() / 1000) % 1000000,
            createdAt: new Date().toISOString(),
            name,
            phone,
            email,
            address,
            payment,
            items: items.map((item) => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            })),
            totalPrice,
        }

        dispatch(clearCart())
        onOrdered(order)
    }

    return (
        <Modal title="Оформление заказа" onClose={onClose}>
            <form className="checkout-form" onSubmit={handleSubmit}>
                <TextInput
                    label="ФИО получателя"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Как к вам обращаться?"
                    required
                />
                <TextInput
                    label="Телефон"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(formatPhone(event.target.value))}
                    placeholder="+7 (___) ___-__-__"
                    inputMode="tel"
                    title="Введите телефон полностью: +7 (999) 123-45-67"
                    required
                />
                {phone !== '' && !isPhoneComplete(phone) && (
                    <p className="checkout-form__error">Введите номер полностью</p>
                )}
                <TextInput
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.ru"
                    autoComplete="email"
                    required
                />
                <TextInput
                    label="Адрес доставки"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="Город, улица, дом, квартира"
                    required
                />

                <fieldset className="checkout-form__group">
                    <legend className="checkout-form__legend">Способ оплаты</legend>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="payment"
                            checked={payment === 'card'}
                            onChange={() => setPayment('card')}
                        />
                        💳 Банковская карта онлайн
                    </label>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="payment"
                            checked={payment === 'cash'}
                            onChange={() => setPayment('cash')}
                        />
                        💵 Наличными при получении
                    </label>
                </fieldset>

                <div className="checkout-form__summary">
                    <span>Товары ({items.length} шт.)</span>
                    <b>{formatPrice(totalPrice)}</b>
                </div>

                <div className="checkout-form__actions">
                    <Button type="submit" disabled={items.length === 0 || !isPhoneComplete(phone)}>
                        Подтвердить заказ
                    </Button>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Отмена
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
