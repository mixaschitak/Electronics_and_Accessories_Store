import { useState } from 'react'

import { removeFromCart, type CartItem } from '@/entities/cart'

import type { Order } from '@/entities/order'
import { CheckoutModal, OrderSuccessModal } from '@/features/checkout'
import { CartItemQuantity } from '@/features/cart-item-quantity'

import { closePanel } from '@/app/model'
import { formatPrice, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, Modal } from '@/shared/ui'
import { CartIcon, TrashIcon } from '@/shared/ui/icons'

import './cart-panel.css'

function CartThumb({ item }: { item: CartItem }) {
    const [failed, setFailed] = useState(false)

    if (!item.imageUrl || failed) {
        return (
            <span className="cart-panel__thumb cart-panel__thumb--placeholder" aria-hidden="true">
                📦
            </span>
        )
    }

    return (
        <img
            className="cart-panel__thumb"
            src={item.imageUrl}
            alt={item.name}
            onError={() => setFailed(true)}
        />
    )
}

// Корзина живёт в layout и открывается из шапки с любой страницы.
export function CartPanel() {
    const dispatch = useAppDispatch()

    const panel = useAppSelector((state) => state.ui.panel)
    const items = useAppSelector((state) => state.cart.items)

    const [checkoutOpen, setCheckoutOpen] = useState(false)
    const [ordered, setOrdered] = useState<Order | null>(null)

    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const handleOrdered = (order: Order) => {
        setCheckoutOpen(false)
        setOrdered(order)
    }

    // Перед оформлением прячем корзину, чтобы не было двух модалок подряд.
    const openCheckout = () => {
        dispatch(closePanel())
        setCheckoutOpen(true)
    }

    return (
        <>
            {panel === 'cart' && (
                <Modal title={`Корзина (${count})`} onClose={() => dispatch(closePanel())}>
                    {items.length === 0 ? (
                        <div className="cart-panel__empty">
                            <CartIcon className="cart-panel__empty-icon" />
                            <b>В корзине пока пусто</b>
                            <p>Добавьте товары из каталога — они появятся здесь.</p>
                            <Button onClick={() => dispatch(closePanel())}>Перейти к покупкам</Button>
                        </div>
                    ) : (
                        <>
                            <ul className="cart-panel__items">
                                {items.map((item) => (
                                    <li className="cart-panel__item" key={item.id}>
                                        <CartThumb item={item} />
                                        <div className="cart-panel__info">
                                            <b>{item.name}</b>
                                            <span>{formatPrice(item.price)}</span>
                                            <CartItemQuantity item={item} />
                                        </div>
                                        <button
                                            type="button"
                                            className="cart-panel__remove"
                                            aria-label={`Убрать «${item.name}» из корзины`}
                                            onClick={() => dispatch(removeFromCart(item.id))}
                                        >
                                            <TrashIcon />
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <div className="cart-panel__summary">
                                <div>
                                    <span>Товары ({count} шт.)</span>
                                    <b>{formatPrice(total)}</b>
                                </div>
                                <div>
                                    <span>Доставка</span>
                                    <b>0 ₽</b>
                                </div>
                                <div className="cart-panel__total">
                                    <span>Итого</span>
                                    <b>{formatPrice(total)}</b>
                                </div>
                            </div>

                            <Button className="cart-panel__checkout" onClick={openCheckout}>
                                Оформить заказ
                            </Button>
                        </>
                    )}
                </Modal>
            )}

            {checkoutOpen && (
                <CheckoutModal onOrdered={handleOrdered} onClose={() => setCheckoutOpen(false)} />
            )}

            {ordered && <OrderSuccessModal order={ordered} onClose={() => setOrdered(null)} />}
        </>
    )
}
