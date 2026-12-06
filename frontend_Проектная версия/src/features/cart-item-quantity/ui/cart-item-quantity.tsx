import { removeFromCart, setCartItemQuantity } from '@/entities/cart'
import type { CartItem } from '@/entities/cart'

import { useAppDispatch } from '@/shared/lib'

import './cart-item-quantity.css'

interface CartItemQuantityProps {
    item: CartItem
}

export function CartItemQuantity({ item }: CartItemQuantityProps) {
    const dispatch = useAppDispatch()

    const changeQuantity = (nextQuantity: number) => {
        if (nextQuantity < 1) {
            dispatch(removeFromCart(item.id))
        } else {
            dispatch(setCartItemQuantity({ id: item.id, quantity: nextQuantity }))
        }
    }

    return (
        <div className="cart-item-quantity">
            <button
                type="button"
                className="cart-item-quantity__button"
                aria-label={item.quantity === 1 ? 'Убрать из корзины' : 'Уменьшить количество'}
                onClick={() => changeQuantity(item.quantity - 1)}
            >
                −
            </button>
            <span className="cart-item-quantity__value">{item.quantity}</span>
            <button
                type="button"
                className="cart-item-quantity__button"
                aria-label="Увеличить количество"
                disabled={item.quantity >= Math.max(item.stock, 1)}
                onClick={() => changeQuantity(item.quantity + 1)}
            >
                +
            </button>
        </div>
    )
}
