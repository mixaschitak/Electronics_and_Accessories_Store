import { useEffect } from 'react'

import { hideToast } from '@/app/model'
import { useAppDispatch, useAppSelector } from '@/shared/lib'

import './toast.css'

// Тост показывается 2,4 секунды и сам исчезает.
export function Toast() {
    const dispatch = useAppDispatch()
    const toast = useAppSelector((state) => state.ui.toast)
    const toastId = useAppSelector((state) => state.ui.toastId)

    useEffect(() => {
        if (!toast) return
        const timer = window.setTimeout(() => dispatch(hideToast()), 2400)
        return () => window.clearTimeout(timer)
    }, [toast, toastId, dispatch])

    if (!toast) return null

    return (
        <div className="toast" role="status">
            {toast}
        </div>
    )
}
