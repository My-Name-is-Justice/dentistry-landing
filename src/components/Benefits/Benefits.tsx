import styles from './Benefits.module.css'

const Benefits = () => {
  const benefits = [
    {
      icon: '🔬',
      title: 'Современное оборудование',
      description: 'Используем последние технологии: 3D-томография, микроскопы, лазеры'
    },
    {
      icon: '💎',
      title: 'Качественные материалы',
      description: 'Только сертифицированные материалы от проверенных производителей'
    },
    {
      icon: '🛡️',
      title: 'Гарантия до 5 лет',
      description: 'Даем гарантию на все виды работ и используемые материалы'
    },
    {
      icon: '💰',
      title: 'Честные цены',
      description: 'Прозрачное ценообразование без скрытых платежей'
    },
    {
      icon: '⏰',
      title: 'Удобное расписание',
      description: 'Работаем без выходных с 9:00 до 21:00, запись онлайн'
    },
    {
      icon: '🅿️',
      title: 'Бесплатная парковка',
      description: 'Для пациентов предусмотрена бесплатная парковка'
    }
  ]

  return (
    <section id="benefits" className={styles.benefits}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Почему выбирают нас</h2>
          <p className={styles.subtitle}>
            Мы создали все условия для комфортного лечения
          </p>
        </div>

        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{benefit.icon}</div>
              <h3 className={styles.cardTitle}>{benefit.title}</h3>
              <p className={styles.description}>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
