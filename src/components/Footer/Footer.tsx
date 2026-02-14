import styles from './Footer.module.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.column}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}>⚕️</span>
              <span className={styles.logoText}>Dentistry</span>
            </a>
            <p className={styles.description}>
              Современная стоматологическая клиника. Полный спектр услуг для всей семьи.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink} aria-label="ВКонтакте">VK</a>
              <a href="#" className={styles.socialLink} aria-label="Telegram">TG</a>
              <a href="#" className={styles.socialLink} aria-label="WhatsApp">WA</a>
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Услуги</h4>
            <ul className={styles.links}>
              <li><a href="#services">Терапевтическая стоматология</a></li>
              <li><a href="#services">Хирургическая стоматология</a></li>
              <li><a href="#services">Ортодонтия</a></li>
              <li><a href="#services">Эстетическая стоматология</a></li>
              <li><a href="#services">Детская стоматология</a></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Информация</h4>
            <ul className={styles.links}>
              <li><a href="#about">О клинике</a></li>
              <li><a href="#benefits">Преимущества</a></li>
              <li><a href="#reviews">Отзывы</a></li>
              <li><a href="#">Цены</a></li>
              <li><a href="#">Политика конфиденциальности</a></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Контакты</h4>
            <ul className={styles.contacts}>
              <li>📍 г. Москва, ул. Стоматологическая, 15</li>
              <li>📞 +7 (495) 123-45-67</li>
              <li>✉️ info@dentistry.ru</li>
              <li>⏰ Ежедневно 9:00 - 21:00</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Dentistry. Все права защищены.
          </p>
          <p className={styles.legal}>
            Лицензия № ЛО-77-01-12345678 от 01.01.2024
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
