import './footer.css'

// Подвал сайта: контакты и пометка, что это учебный проект.
export function Footer() {
    return (
        <footer className="app-footer">
            <div className="app-footer__inner">
                <p>📞 8 800 000-00-00</p>
                <p className="app-footer__note">Учебный проект — техника и аксессуары с доставкой по России</p>
            </div>
        </footer>
    )
}
