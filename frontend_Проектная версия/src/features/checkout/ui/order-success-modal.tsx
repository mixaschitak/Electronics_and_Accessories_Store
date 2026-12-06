import { formatPrice } from '@/shared/lib'
import { Button, Modal } from '@/shared/ui'

import type { Order } from '../model/order.types'

import './order-success-modal.css'

interface OrderSuccessModalProps {
    order: Order
    onClose: () => void
}

export function OrderSuccessModal({ order, onClose }: OrderSuccessModalProps) {
    return (
        <Modal title="✅ Заказ оформлен" onClose={onClose}>
            <p className="order-success__number">Заказ №{order.id}</p>

            <ul className="order-success__items">
                {order.items.map((item, index) => (
                    <li key={index} className="order-success__item">
                        <span>
                            {item.name} × {item.quantity}
                        </span>
                        <span className="order-success__price">{formatPrice(item.price * item.quantity)}</span>
                    </li>
                ))}
            </ul>

            <p className="order-success__total">Сумма: {formatPrice(order.totalPrice)}</p>
            <p className="order-success__note">Мы свяжемся с вами для подтверждения доставки.</p>

            <Button onClick={onClose}>Отлично!</Button>
        </Modal>
    )
}
