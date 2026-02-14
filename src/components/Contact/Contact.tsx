import styles from './Contact.module.css'

const Contact = () => {
  const contacts = [
    {
      icon: '📍',
      title: 'Адрес',
      value: 'г. Москва, ул. Стоматологическая, д. 15'
    },
    {
      icon: '📞',
      title: 'Телефон',
      value: '+7 (495) 123-45-67'
    },
    {
      icon: '⏰',
      title: 'Режим работы',
      value: 'Ежедневно с 9:00 до 21:00'
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'info@dentistry.ru'
    }
  ]

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    // Здесь будет логика отправки формы
    alert('Форма отправлена! (демо)')
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Запишитесь на приём</h2>
          <p className={styles.subtitle}>
            Оставьте заявку и мы свяжемся с вами в ближайшее время
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Контактная информация</h3>
            <div className={styles.contacts}>
              {contacts.map((contact, index) => (
                <div key={index} className={styles.contactItem}>
                  <span className={styles.contactIcon}>{contact.icon}</span>
                  <div>
                    <div className={styles.contactTitle}>{contact.title}</div>
                    <div className={styles.contactValue}>{contact.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.mapWrapper}>
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=37.617635,55.755814&z=15&pt=37.617635,55.755814,pm2rdm"
                width="100%"
                height="300"
                title="Карта проезда"
                className={styles.map}
              />
            </div>
          </div>

          <div className={styles.formWrapper}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Ваше имя</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Иван Иванов"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+7 (___) ___-__-__"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="service">Услуга</label>
                <select id="service" name="service" required>
                  <option value="">Выберите услугу</option>
                  <option value="therapy">Терапевтическая стоматология</option>
                  <option value="surgery">Хирургическая стоматология</option>
                  <option value="orthodontics">Ортодонтия</option>
                  <option value="aesthetic">Эстетическая стоматология</option>
                  <option value="kids">Детская стоматология</option>
                  <option value="diagnostics">Диагностика</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="source">Откуда вы о нас?</label>
                <select id="source" name="source" required>
                  <option value="">Выберите вариант</option>
                  <option value="client">Клиент</option>
                  <option value="partner">Партнёр</option>
                  <option value="friend">От друга</option>
                  <option value="messenger">Мессенджер</option>
                  <option value="social">Соцсети</option>
                  <option value="advertising">Реклама</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Комментарий</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Опишите вашу проблему или пожелания..."
                />
              </div>

              <div className={styles.messengerButtons}>
                <a
                  href="https://wa.me/74951234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.messengerButton}
                >
                  💬 WhatsApp
                </a>
                <a
                  href="https://t.me/dentistry_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.messengerButton}
                >
                  ✈️ Telegram
                </a>
              </div>

              <button type="submit" className={styles.submitButton}>
                Записаться на приём
              </button>

              <p className={styles.policy}>
                Нажимая кнопку, вы соглашаетесь с{' '}
                <a href="#">политикой конфиденциальности</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
