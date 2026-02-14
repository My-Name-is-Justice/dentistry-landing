import styles from './About.module.css'

const About = () => {
  const stats = [
    { value: '15+', label: 'Лет опыта' },
    { value: '10k+', label: 'Пациентов' },
    { value: '98%', label: 'Довольных' },
    { value: '24/7', label: 'Поддержка' }
  ]

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.text}>
            <h2 className={styles.title}>О нашей клинике</h2>
            <p className={styles.description}>
              Dentistry — это современная стоматологическая клиника, где каждая улыбка важна.
              Мы работаем с 2009 года и помогли тысячам пациентов обрести здоровые и красивые зубы.
            </p>
            <p className={styles.description}>
              Наша команда — это опытные врачи, которые постоянно совершенствуют свои навыки
              и используют только проверенные технологии и материалы.
            </p>
            <ul className={styles.features}>
              <li className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Сертифицированные врачи с опытом от 10 лет</span>
              </li>
              <li className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Современное оборудование последнего поколения</span>
              </li>
              <li className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Индивидуальный подход к каждому пациенту</span>
              </li>
              <li className={styles.feature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Гарантия на все виды работ до 5 лет</span>
              </li>
            </ul>
          </div>
          <div className={styles.image}>
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=500&fit=crop"
              alt="Офис стоматологической клиники"
              className={styles.clinicPhoto}
            />
            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.stat}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
