import { imageUrl, money } from '../../../shared/api/api.ts'
import { useStore } from '../../../app/model/ui/store.tsx'
import type { Product } from '../../../entities/product/model/types.ts'
import { BoxIcon, CompareIcon } from '../../../shared/ui/Icons.tsx'
import './comparison-panel.css'

type Props = { open: boolean; onClose: () => void }

const BASE_ROWS: { label: string; get: (product: Product) => string | undefined }[] = [
  { label: 'Бренд / производитель', get: (p) => p.manufacturer?.name },
  { label: 'Категория', get: (p) => p.category?.name },
  { label: 'Цвет', get: (p) => p.color?.name ?? p.specifications?.['Цвет'] },
  { label: 'Материал корпуса', get: (p) => p.material?.name ?? p.specifications?.['Материал корпуса'] },
  { label: 'Память / накопитель', get: (p) => p.storage?.name ?? p.specifications?.['Объём накопителя'] },
  { label: 'Оперативная память', get: (p) => p.ram?.name ?? p.specifications?.['Оперативная память'] },
  { label: 'Процессор', get: (p) => p.processor?.name ?? p.specifications?.['Процессор'] },
  { label: 'Экран', get: (p) => p.screenType?.name ?? p.specifications?.['Тип экрана'] },
  { label: 'Материал / покрытие', get: (p) => p.material?.name },
  { label: 'Состояние', get: (p) => p.condition?.name },
  { label: 'Год / дата выпуска', get: (p) => p.releaseDate?.name },
  { label: 'Габариты', get: (p) => p.specifications?.['Габариты'] ?? p.specifications?.['Размеры'] ?? p.specifications?.['Размеры (Ш×В×Г)'] },
  { label: 'Вес', get: (p) => p.specifications?.['Вес'] },
  { label: 'Подключение / интерфейсы', get: (p) => p.specifications?.['Интерфейсы'] ?? p.specifications?.['Подключение'] ?? p.specifications?.['Интерфейс'] },
  { label: 'Питание', get: (p) => p.specifications?.['Питание'] ?? p.specifications?.['Источник питания'] ?? p.specifications?.['Энергопотребление'] },
  { label: 'Совместимость', get: (p) => p.specifications?.['Совместимость'] },
  { label: 'Комплектация', get: (p) => p.specifications?.['Комплектация'] },
  { label: 'Описание', get: (p) => p.description },
  { label: 'Цена', get: (p) => money(p.price) },
  { label: 'Наличие', get: (p) => p.stock > 0 ? `В наличии · ${p.stock} шт.` : 'Нет в наличии' },
  { label: 'Рейтинг покупателей', get: (p) => `${p.rating ?? '—'} / 5` },
  { label: 'Количество отзывов', get: (p) => String(p.reviewsCount ?? 0) },
]

export function CompareModal({ open, onClose }: Props) {
  const { compare, toggleCompare, clearCompare, addToCart } = useStore()
  const extraKeys = compare.length
    ? Object.keys(compare[0].specifications ?? {}).filter((key) =>
        compare.every((product) => {
          const value = product.specifications?.[key]
          return Boolean(value && value.trim() && value !== '—' && value !== '-')
        }),
      )
    : []
  const rows = [...BASE_ROWS, ...extraKeys.map((label) => ({ label, get: (p: Product) => p.specifications?.[label] }))]
    .filter((row) => compare.every((product) => {
      const value = row.get(product)
      return Boolean(value && value.trim() && value !== '—' && value !== '-')
    }))
  if (!open) return null

  return (
    <div className="comparison-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <section className="comparison-dialog" role="dialog" aria-modal="true" aria-label="Сравнение товаров">
        <header className="comparison-header">
          <div>
            <span className="comparison-eyebrow">A-MARKET · ВЫБОР ТЕХНИКИ</span>
            <h2>Сравнение товаров</h2>
            <p>Сопоставьте характеристики и выберите подходящее устройство</p>
          </div>
          <button type="button" className="comparison-close" onClick={onClose} aria-label="Закрыть">×</button>
        </header>
        {compare.length === 0 ? (
          <div className="comparison-empty">
            <CompareIcon className="comparison-empty-icon" />
            <b>Пока нечего сравнивать</b>
            <p>Добавьте товары в сравнение из каталога — здесь появятся их фотографии и характеристики.</p>
            <button type="button" className="comparison-primary" onClick={onClose}>Вернуться в каталог</button>
          </div>
        ) : <>
          <div className="comparison-summary"><span>{compare.length} из 4 товаров</span><button type="button" onClick={clearCompare}>Очистить список</button></div>
          <div className="comparison-scroll">
            <table className="comparison-table">
              <thead><tr>
                <th className="comparison-sticky-label">Характеристики</th>
                {compare.map((p) => <th className="comparison-product-head" key={p.id}>
                  <button className="comparison-remove" type="button" onClick={() => toggleCompare(p)} aria-label={`Убрать ${p.name}`}>×</button>
                  <div className="comparison-image">{imageUrl(p.imageUrl, p.name) ? <img src={imageUrl(p.imageUrl, p.name)} alt={p.name} /> : <BoxIcon />}</div>
                  <span className="comparison-brand">{p.manufacturer?.name ?? 'А-маркет'}</span>
                  <strong className="comparison-name">{p.name}</strong>
                  <b className="comparison-price">{money(p.price)}</b>
                  <button className="comparison-cart" type="button" disabled={p.stock <= 0} onClick={() => addToCart(p)}>{p.stock > 0 ? 'В корзину' : 'Нет в наличии'}</button>
                </th>)}
              </tr></thead>
              <tbody>{rows.map((row, i) => <tr key={row.label} className={i < BASE_ROWS.length ? 'comparison-common-row' : 'comparison-spec-row'}>
                <th className="comparison-sticky-label">{row.label}</th>
                {compare.map((p) => <td key={p.id}>{row.get(p)}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
          <footer className="comparison-footer"><span>Характеристики приведены по данным карточек товаров</span><button type="button" className="comparison-secondary" onClick={onClose}>Продолжить выбор</button></footer>
        </>}
      </section>
    </div>
  )
}
