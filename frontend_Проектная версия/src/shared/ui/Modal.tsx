import { useEffect, type ReactNode } from 'react'

import './modal.css'

interface ModalProps {
    title: string
    onClose: () => void
    children: ReactNode
    wide?: boolean
}

export function Modal({ title, onClose, children, wide }: ModalProps) {
    // Esc закрывает окно, а фон не прокручивается, пока модалка открыта.
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        document.addEventListener('keydown', onKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [onClose])

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className={`modal ${wide ? 'modal--wide' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal__header">
                    <h2 className="modal__title">{title}</h2>
                    <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">
                        ×
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}
