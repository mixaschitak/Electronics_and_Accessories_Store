import { ArrowLeftIcon, ArrowRightIcon } from '@/shared/ui/icons'

import './pagination.css'

interface PaginationProps {
    page: number
    totalPages: number
    onChange: (page: number) => void
}

// Окно страниц: 1 … 4 5 6 … 12 — чтобы кнопок не было слишком много.
function pageWindow(page: number, totalPages: number): (number | 'dots')[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    const pages: (number | 'dots')[] = [1]
    const start = Math.max(2, page - 1)
    const end = Math.min(totalPages - 1, page + 1)

    if (start > 2) pages.push('dots')
    for (let value = start; value <= end; value += 1) pages.push(value)
    if (end < totalPages - 1) pages.push('dots')
    pages.push(totalPages)

    return pages
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null

    return (
        <nav className="pagination" aria-label="Страницы каталога">
            <button
                type="button"
                className="pagination__arrow"
                onClick={() => onChange(page - 1)}
                disabled={page <= 1}
                aria-label="Предыдущая страница"
            >
                <ArrowLeftIcon />
            </button>

            {pageWindow(page, totalPages).map((value, index) =>
                value === 'dots' ? (
                    <span key={`dots-${index}`} className="pagination__dots">
                        …
                    </span>
                ) : (
                    <button
                        key={value}
                        type="button"
                        className={`pagination__page ${value === page ? 'pagination__page--active' : ''}`}
                        onClick={() => onChange(value)}
                        aria-current={value === page ? 'page' : undefined}
                    >
                        {value}
                    </button>
                ),
            )}

            <button
                type="button"
                className="pagination__arrow"
                onClick={() => onChange(page + 1)}
                disabled={page >= totalPages}
                aria-label="Следующая страница"
            >
                <ArrowRightIcon />
            </button>
        </nav>
    )
}
