import { Link } from 'react-router'
import { ButtonLink } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { PhotoPlaceholder } from '@/shared/ui/PhotoPlaceholder'
import styles from './Hero.module.scss'

export const Hero = () => (
  <section className={styles.hero} data-surface="dark">
    <Container className={styles.inner}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>3D-друковані фігурки</p>
        <h1 className={styles.title}>Боги й герої, яких можна взяти в руки</h1>
        <p className={styles.lead}>
          Фігурки грецьких, скандинавських і єгипетських богів та героїв, надруковані на
          3D-принтері. До кожної — історія персонажа в нашому довіднику міфів.
        </p>
        <div className={styles.actions}>
          <ButtonLink to="/figurines" size="lg">
            До каталогу
          </ButtonLink>
          <ButtonLink to="/lore" size="lg" variant="secondary">
            Читати міфи
          </ButtonLink>
        </div>
      </div>
      <Link to="/figurines/zeus-thunderer" className={styles.photoLink}>
        <PhotoPlaceholder
          alt="Фігурка Зевса Громовержця"
          caption="Фото головної фігурки"
          tone="dark"
          className={styles.photo}
        />
      </Link>
    </Container>
  </section>
)
