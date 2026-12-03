import { imageUrl, money } from '../../../shared/api/api.ts'
import { useStore } from '../../../app/model/ui/store.tsx'
import { BoxIcon, HeartIcon, TrashIcon } from '../../../shared/ui/Icons.tsx'
import { Modal } from '../../../shared/ui/Modal.tsx'
import { Stars } from '../../../shared/ui/Rating.tsx'

type Props = {
  open: boolean
  onClose: () => void
}

export function FavoritesModal({ open, onClose }: Props) {
  const { favorites, toggleFavorite, addToCart } = useStore()

  return (
    <Modal open={open} onClose={onClose} className="modal-favorites" label="Избранное">
      <div className="modal-head">
        <h2>Избранное <span>({favorites.length})</span></h2>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <HeartIcon className="empty-icon" />
          <b>Здесь пока пусто</b>
          <p>Нажимайте на сердечко в карточке товара, чтобы сохранить его.</p>
          <button type="button" className="primary-button" onClick={onClose}>Перейти к покупкам</button>
        </div>
      ) : (
        <div className="favorites-list">
          {favorites.map((product) => (
            <div className="favorite-line" key={product.id}>
              <div className="cart-thumb">
                {imageUrl(product.imageUrl, product.name) ? <img src={imageUrl(product.imageUrl, product.name)} alt={product.name} /> : <BoxIcon />}
              </div>
              <div className="favorite-info">
                <b>{product.name}</b>
                <Stars value={product.rating} reviews={product.reviewsCount} />
                <span>{money(product.price)}</span>
              </div>
              <button type="button" className="pill-button" onClick={() => addToCart(product)}>В корзину</button>
              <button type="button" className="trash-button" onClick={() => toggleFavorite(product)} aria-label="Удалить">
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
      )}
    </Modal>
  )
}
