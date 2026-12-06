import { Link } from 'react-router'
import { ButtonLink } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { PhotoPlaceholder } from '@/shared/ui/PhotoPlaceholder'
import styles from './StorySection.module.scss'

export const StorySection = () => (
  <section className={styles.section} aria-labelledby="story-title">
    <Container className={styles.inner}>
      <Link to="/lore/greek/zeus" className={styles.photoLink}>
        <PhotoPlaceholder
          alt="Міф про Зевса: фігурка й ілюстрація"
          caption="Фігурка + ілюстрація міфу"
          className={styles.photo}
        />
      </Link>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Магазин і довідник</p>
        <h2 id="story-title" className={styles.title}>
          Кожна фігурка — це історія
        </h2>
        <p className={styles.text}>
          Зевс скинув батька Кроноса й поділив світ із братами: собі взяв небо, Посейдону — море,
          Аїду — підземне царство. На сторінці кожної фігурки є коротке «Хто це?» з посиланням на
          повну історію персонажа.
        </p>
        <div className={styles.actions}>
          <ButtonLink to="/lore/greek/zeus">Читати про Зевса</ButtonLink>
          <ButtonLink to="/figurines/zeus-thunderer" variant="secondary">
            Фігурка Зевса
          </ButtonLink>
        </div>
      </div>
    </Container>
  </section>
)
