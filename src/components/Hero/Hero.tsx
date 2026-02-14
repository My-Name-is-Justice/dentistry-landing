import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}></div>
      <div className="container">
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Современная стоматология
            <span className={styles.titleAccent}> без боли и страха</span>
          </h1>
          <p className={styles.subtitle}>
            Лечение зубов любой сложности с гарантией. Используем передовые технологии и индивидуальный подход к каждому пациенту.
          </p>
          <div className={styles.actions}>
            <a href="#contact" className={styles.primaryButton}>
              Записаться на приём
            </a>
            <a href="#services" className={styles.secondaryButton}>
              Узнать больше
            </a>
          </div>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Бесплатная консультация</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Гарантия на работы</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>✓</span>
              <span>Удобное расположение</span>
            </div>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imageCard}>
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=600&fit=crop"
              alt="Современная стоматологическая клиника"
              className={styles.clinicImage}
            />
          </div>
        </div>
      </div>
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
