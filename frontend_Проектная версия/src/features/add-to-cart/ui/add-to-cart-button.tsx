import { addToCart } from '@/entities/cart'
import type { Product } from '@/entities/product'

import { showToast } from '@/app/model'
import { useAppDispatch } from '@/shared/lib'
import { Button } from '@/shared/ui'

interface AddToCartButtonProps {
    product: Product
    quantity?: number
    className?: string
    label?: string
    onAdded?: () => void
}

export function AddToCartButton({
    product,
    quantity = 1,
    className,
    label = 'В корзину',
    onAdded,
}: AddToCartButtonProps) {
    const dispatch = useAppDispatch()

    const handleClick = () => {
        dispatch(addToCart({ product, quantity }))
        dispatch(showToast('Товар добавлен в корзину'))
        onAdded?.()
    }

    return (
        <Button
            className={className}
            onClick={handleClick}
            disabled={product.stock <= 0}
        >
            {product.stock <= 0 ? 'Нет в наличии' : label}
        </Button>
    )
}
