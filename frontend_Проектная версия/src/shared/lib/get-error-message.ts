export function getErrorMessage(error: unknown): string {
    if (error && typeof error === 'object' && 'status' in error) {
        const { status, data } = error as { status: unknown; data?: unknown }

        if (status === 'FETCH_ERROR') {
            return 'Сервер не отвечает. Запустите backend: dotnet run'
        }

        if (data && typeof data === 'object' && 'message' in data) {
            const message = (data as { message?: unknown }).message
            if (typeof message === 'string' && message !== '') {
                return message
            }
        }

        return `Ошибка сервера: ${String(status)}`
    }

    return 'Что-то пошло не так. Попробуйте ещё раз.'
}
