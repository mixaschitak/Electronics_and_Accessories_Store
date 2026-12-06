export function plural(count: number, forms: [string, string, string]): string {
    const abs = Math.abs(count) % 100
    const last = abs % 10

    if (abs > 10 && abs < 20) return forms[2]
    if (last === 1) return forms[0]
    if (last >= 2 && last <= 4) return forms[1]
    return forms[2]
}

export function reviewsLabel(count: number): string {
    return `${count} ${plural(count, ['отзыв', 'отзыва', 'отзывов'])}`
}

export function productsLabel(count: number): string {
    return `${count} ${plural(count, ['товар', 'товара', 'товаров'])}`
}
