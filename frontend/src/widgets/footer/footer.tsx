import './footer.css'

// Подвал сайта: контакты и пометка, что это учебный проект.
export function Footer() {
  return (
    <footer className="app-footer">
      <div className="app-footer__inner">
        <p>📞 +7 (900) 123-45-67</p>
        <p>🕒 Ежедневно с 10:00 до 22:00</p>
        <p className="app-footer__note">Учебный проект — заказы не доставляем 🙂</p>
      </div>
    </footer>
  )
}
