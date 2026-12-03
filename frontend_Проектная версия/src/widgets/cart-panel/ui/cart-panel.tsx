import { imageUrl, money } from '../../../shared/api/api.ts'
import { useStore } from '../../../app/model/ui/store.tsx'
import { BoxIcon, CartIcon, MinusIcon, PlusIcon, TrashIcon } from '../../../shared/ui/Icons.tsx'
import { Modal } from '../../../shared/ui/Modal.tsx'

type Props = {
  open: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartModal({ open, onClose, onCheckout }: Props) {
  const { cart, cartCount, cartTotal, setQuantity, removeFromCart } = useStore()

  return (
    <Modal open={open} onClose={onClose} className="modal-cart" label="Корзина">
      <div className="modal-head">
        <h2>Моя корзина <span>({cartCount})</span></h2>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <CartIcon className="empty-icon" />
          <b>В корзине пока пусто</b>
          <p>Добавьте товары из каталога — они появятся здесь.</p>
          <button type="button" className="primary-button" onClick={onClose}>Перейти к покупкам</button>
        </div>
      ) : (
        <>
          <div className="cart-lines">
            {cart.map(({ product, quantity }) => (
              <div className="cart-line" key={product.id}>
                <div className="cart-thumb">
                  {imageUrl(product.imageUrl, product.name) ? <img src={imageUrl(product.imageUrl, product.name)} alt={product.name} /> : <BoxIcon />}
                </div>
                <div className="cart-line-info">
                  <b>{product.name}</b>
                  <span className="cart-line-desc">{product.description}</span>
                  <strong>{money(product.price)}</strong>
                </div>
                <div className="stepper stepper-small">
                  <button type="button" onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Меньше">
                    <MinusIcon />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                    aria-label="Больше"
                  >
                    <PlusIcon />
                  </button>
                </div>
                <button type="button" className="trash-button" onClick={() => removeFromCart(product.id)} aria-label="Удалить">
                  <TrashIcon />
                </button>
              </div>
            ))}
          </div>

          <div className="summary">
            <div><span>Товары ({cartCount} шт.)</span><b>{money(cartTotal)}</b></div>
            <div><span>Доставка</span><b>0 ₽</b></div>
            <div className="summary-total"><span>Итого</span><b>{money(cartTotal)}</b></div>
          </div>

          <button type="button" className="primary-button" onClick={onCheckout}>Оформить заказ</button>
        </>
      )}
    </Modal>
  )
}
