import { useEffect, useState } from 'react'
import { money } from '../../../shared/api/api.ts'
import { useAuth } from '../../../entities/user/model/ui/auth.tsx'
import { useStore } from '../../../app/model/ui/store.tsx'
import { CardIcon, CashIcon, CheckIcon } from '../../../shared/ui/Icons.tsx'
import { Modal } from '../../../shared/ui/Modal.tsx'

type Props = {
  open: boolean
  onClose: () => void
}

type Payment = 'card' | 'cash'

export function CheckoutModal({ open, onClose }: Props) {
  const { cart, cartCount, cartTotal, clearCart, notify } = useStore()
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState<Payment>('card')
  const [order, setOrder] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setOrder(null)
    if (user) {
      setName(user.name)
      setPhone(user.phone)
      setEmail(user.email)
    }
  }, [open, user])

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const number = `AM-${Date.now().toString().slice(-6)}`
    setOrder(number)
    clearCart()
    notify('Заказ оформлен')
  }

  return (
    <Modal open={open} onClose={onClose} className="modal-checkout" label="Оформление заказа">
      {order ? (
        <div className="checkout-success">
          <span className="success-icon"><CheckIcon /></span>
          <h2>Заказ оформлен</h2>
          <p>Номер заказа <b>{order}</b>. Мы свяжемся с вами для подтверждения доставки.</p>
          <button type="button" className="primary-button" onClick={onClose}>Вернуться в каталог</button>
        </div>
      ) : (
        <form className="checkout-form" onSubmit={submit}>
          <div className="modal-head">
            <h2>Оформление заказа</h2>
          </div>

          <div className="form-grid">
            <label className="field field-full">
              <span>ФИО получателя</span>
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Введите ФИО" required />
            </label>
            <label className="field">
              <span>Телефон</span>
              <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Введите телефон" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Введите почту" required />
            </label>
            <label className="field field-full">
              <span>Адрес доставки</span>
              <input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Город, улица, дом, квартира" required />
            </label>
          </div>

          <fieldset className="payment">
            <legend>Способ оплаты</legend>
            <label className={`payment-option ${payment === 'card' ? 'is-active' : ''}`}>
              <input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} />
              <CardIcon />
              <span>Банковская карта онлайн</span>
            </label>
            <label className={`payment-option ${payment === 'cash' ? 'is-active' : ''}`}>
              <input type="radio" name="payment" checked={payment === 'cash'} onChange={() => setPayment('cash')} />
              <CashIcon />
              <span>Наличными при получении</span>
            </label>
          </fieldset>

          <div className="summary">
            <div><span>Товары ({cartCount} шт.)</span><b>{money(cartTotal)}</b></div>
            <div><span>Доставка</span><b>0 ₽</b></div>
            <div className="summary-total"><span>Итого к оплате</span><b>{money(cartTotal)}</b></div>
          </div>

          <button type="submit" className="primary-button" disabled={cart.length === 0}>
            Подтвердить заказ
          </button>
        </form>
      )}
    </Modal>
  )
}
