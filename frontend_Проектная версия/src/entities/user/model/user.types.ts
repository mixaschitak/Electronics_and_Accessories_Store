export interface User {
    id: number
    name: string
    email: string
    phone: string
    role: string
}

export interface RegisterDto {
    name: string
    email: string
    phone: string
    password: string
}

export interface LoginDto {
    login: string
    password: string
}

export interface AuthResponse {
    token: string
    user: User
}
