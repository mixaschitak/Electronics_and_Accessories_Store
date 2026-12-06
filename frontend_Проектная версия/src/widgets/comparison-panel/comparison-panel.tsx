import type { Product } from '@/entities/product'
import { addToCart } from '@/entities/cart'
import { clearCompare, toggleCompare } from '@/entities/compare'

import { closePanel, showToast } from '@/app/model'
import { formatPrice, useAppDispatch, useAppSelector } from '@/shared/lib'
import { Button, Modal } from '@/shared/ui'
import { CompareIcon } from '@/shared/ui/icons'

import './comparison-panel.css'

// Строки сравнения: сначала общие для всех товаров, потом специфичные характеристики.
const BASE_ROWS: { label: string; get: (product: Product) => string | undefined }[] = [
    { label: 'Бренд / производитель', get: (product) => product.manufacturer?.name },
    { label: 'Категория', get: (product) => product.category?.name },
    { label: 'Цвет', get: (product) => product.color?.name ?? product.specifications?.['Цвет'] },
    { label: 'Материал корпуса', get: (product) => product.material?.name ?? product.specifications?.['Материал корпуса'] },
    { label: 'Память / накопитель', get: (product) => product.storage?.name ?? product.specifications?.['Объём накопителя'] },
    { label: 'Оперативная память', get: (product) => product.ram?.name ?? product.specifications?.['Оперативная память'] },
    { label: 'Процессор', get: (product) => product.processor?.name ?? product.specifications?.['Процессор'] },
    { label: 'Экран', get: (product) => product.screenType?.name ?? product.specifications?.['Тип экрана'] },
    { label: 'Состояние', get: (product) => product.condition?.name },
    { label: 'Год / дата выпуска', get: (product) => product.releaseDate?.name },
    { label: 'Габариты', get: (product) => product.specifications?.['Габариты'] ?? product.specifications?.['Размеры'] },
    { label: 'Вес', get: (product) => product.specifications?.['Вес'] },
    { label: 'Подключение', get: (product) => product.specifications?.['Интерфейсы'] ?? product.specifications?.['Подключение'] },
    { label: 'Описание', get: (product) => product.description },
    { label: 'Цена', get: (product) => formatPrice(product.price) },
    { label: 'Наличие', get: (product) => (product.stock > 0 ? `В наличии · ${product.stock} шт.` : 'Нет в наличии') },
    { label: 'Рейтинг покупателей', get: (product) => `${product.rating} / 5` },
    { label: 'Количество отзывов', get: (product) => String(product.reviewsCount) },
]

export function ComparisonPanel() {
    const dispatch = useAppDispatch()

    const panel = useAppSelector((state) => state.ui.panel)
    const compare = useAppSelector((state) => state.compare.items)

    if (panel !== 'compare') return null

    const extraKeys = compare.length
        ? Object.keys(compare[0].specifications ?? {}).filter((key) =>
              compare.every((product) => {
                  const value = product.specifications?.[key]
                  return Boolean(value && value.trim() && value !== '—' && value !== '-')
              }),
          )
        : []

    const rows = [
        ...BASE_ROWS,
        ...extraKeys.map((label) => ({ label, get: (product: Product) => product.specifications?.[label] })),
    ].filter((row) =>
        compare.every((product) => {
            const value = row.get(product)
            return Boolean(value && value.trim() && value !== '—' && value !== '-')
        }),
    )

    const add = (product: Product) => {
        dispatch(addToCart({ product }))
        dispatch(showToast('Товар добавлен в корзину'))
    }

    return (
        <Modal title="Сравнение товаров" onClose={() => dispatch(closePanel())} wide>
            {compare.length === 0 ? (
                <div className="comparison-panel__empty">
                    <CompareIcon className="comparison-panel__empty-icon" />
                    <b>Пока нечего сравнивать</b>
                    <p>Добавьте товары в сравнение из каталога — здесь появятся их характеристики.</p>
                    <Button onClick={() => dispatch(closePanel())}>Вернуться в каталог</Button>
                </div>
            ) : (
                <>
                    <div className="comparison-panel__summary">
                        <span>{compare.length} из 4 товаров</span>
                        <button type="button" onClick={() => dispatch(clearCompare())}>
                            Очистить список
                        </button>
                    </div>

                    <div className="comparison-panel__scroll">
                        <table className="comparison-panel__table">
                            <thead>
                                <tr>
                                    <th className="comparison-panel__label">Характеристики</th>
                                    {compare.map((product) => (
                                        <th className="comparison-panel__product" key={product.id}>
                                            <button
                                                type="button"
                                                className="comparison-panel__remove"
                                                onClick={() => dispatch(toggleCompare(product))}
                                                aria-label={`Убрать ${product.name}`}
                                            >
                                                ×
                                            </button>
                                            <div className="comparison-panel__image">
                                                {product.imageUrl ? (
                                                    <img src={product.imageUrl} alt={product.name} />
                                                ) : (
                                                    <span aria-hidden="true">📦</span>
                                                )}
                                            </div>
                                            <span className="comparison-panel__brand">
                                                {product.manufacturer?.name ?? 'А-маркет'}
                                            </span>
                                            <strong className="comparison-panel__name">{product.name}</strong>
                                            <b className="comparison-panel__price">{formatPrice(product.price)}</b>
                                            <Button
                                                className="comparison-panel__cart"
                                                disabled={product.stock <= 0}
                                                onClick={() => add(product)}
                                            >
                                                {product.stock > 0 ? 'В корзину' : 'Нет в наличии'}
                                            </Button>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr key={row.label}>
                                        <th className="comparison-panel__label">{row.label}</th>
                                        {compare.map((product) => (
                                            <td key={product.id}>{row.get(product)}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="comparison-panel__footer">
                        <button type="button" className="btn btn--ghost" onClick={() => dispatch(closePanel())}>
                            Продолжить выбор
                        </button>
                    </div>
                </>
            )}
        </Modal>
    )
}
