import styles from './Services.module.css'

const services = [
  {
    icon: '🦷',
    title: 'Терапевтическая стоматология',
    description: 'Лечение кариеса, пульпита и периодонтита с применением современных материалов.',
    price: 'от 3 000 ₽'
  },
  {
    icon: '👨‍⚕️',
    title: 'Хирургическая стоматология',
    description: 'Удаление зубов любой сложности, имплантация и костная пластика.',
    price: 'от 5 000 ₽'
  },
  {
    icon: '😁',
    title: 'Ортодонтия',
    description: 'Исправление прикуса брекетами и элайнерами для детей и взрослых.',
    price: 'от 40 000 ₽'
  },
  {
    icon: '✨',
    title: 'Эстетическая стоматология',
    description: 'Отбеливание, виниры и художественная реставрация для идеальной улыбки.',
    price: 'от 15 000 ₽'
  },
  {
    icon: '👶',
    title: 'Детская стоматология',
    description: 'Лечение молочных и постоянных зубов в игровой форме без страха.',
    price: 'от 2 500 ₽'
  },
  {
    icon: '🔍',
    title: 'Диагностика',
    description: '3D-томография, панорамный снимок и полная консультация.',
    price: 'от 1 500 ₽'
  }
]

const Services = () => {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Наши услуги</h2>
          <p className={styles.subtitle}>
            Полный спектр стоматологических услуг от опытных врачей
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
              <div className={styles.price}>{service.price}</div>
              <a href="#contact" className={styles.cardButton}>
                Записаться
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
