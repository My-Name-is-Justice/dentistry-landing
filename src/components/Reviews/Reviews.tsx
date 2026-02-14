import styles from './Reviews.module.css'

const reviews = [
  {
    name: 'Анна Петрова',
    service: 'Имплантация',
    text: 'Прекрасная клиника! Делала имплантацию, всё прошло без боли. Врач очень внимательный, объяснил каждый этап процесса. Результатом очень довольна!',
    rating: 5,
    date: 'Январь 2025',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
  },
  {
    name: 'Михаил Сидоров',
    service: 'Брекеты',
    text: 'Ставил брекеты год назад. Уже вижу отличный результат! Ортодонт молодец, всегда на связи, отвечает на вопросы. Рекомендую эту клинику.',
    rating: 5,
    date: 'Декабрь 2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    name: 'Елена Козлова',
    service: 'Отбеливание',
    text: 'Делала профессиональное отбеливание. Улыбка стала голливудской! Процедура быстрая, без чувствительности. Спасибо врачу за профессионализм!',
    rating: 5,
    date: 'Ноябрь 2024',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  }
]

const Reviews = () => {
  return (
    <section id="reviews" className={styles.reviews}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Отзывы пациентов</h2>
          <p className={styles.subtitle}>
            Что говорят о нас наши пациенты
          </p>
        </div>

        <div className={styles.grid}>
          {reviews.map((review, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.rating}>
                {'★'.repeat(review.rating)}
              </div>
              <p className={styles.text}>"{review.text}"</p>
              <div className={styles.footer}>
                <div className={styles.author}>
                  <img src={review.avatar} alt={review.name} className={styles.avatar} />
                  <div>
                    <div className={styles.name}>{review.name}</div>
                    <div className={styles.service}>{review.service}</div>
                  </div>
                </div>
                <div className={styles.date}>{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
