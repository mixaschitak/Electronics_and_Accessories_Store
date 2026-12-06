import { ProductCard } from '@/entities/product'
import type { Product } from '@/entities/product'

import { AddToCartButton } from '@/features/add-to-cart'
import { CompareButton } from '@/features/compare-button'
import { FavoriteButton } from '@/features/favorite-button'

import './product-list.css'

interface ProductListProps {
    products: Product[]
    onOpen: (product: Product) => void
}

// Сетка карточек. Действия приходят из features через слоты карточки:
// так entities не импортирует features (в FSD импорты идут только вниз).
export function ProductList({ products, onOpen }: ProductListProps) {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={onOpen}
                    tools={
                        <>
                            <FavoriteButton product={product} />
                            <CompareButton product={product} />
                        </>
                    }
                    actions={<AddToCartButton product={product} />}
                />
            ))}
        </div>
    )
}
