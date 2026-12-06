import './footer.css'

// Подвал сайта: контакты и короткая информация о магазине.
export function Footer() {
    return (
        <footer className="app-footer">
            <div className="app-footer__inner">
                <span>© 2026 А-маркет</span>
                <span>Техника и аксессуары с доставкой по России</span>
                <span>Поддержка: 8 800 000-00-00</span>
            </div>
        </footer>
    )
}
