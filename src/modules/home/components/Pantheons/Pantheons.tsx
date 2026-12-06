import { Container } from '@/shared/ui/Container'
import { EgyptianPantheonCard } from '../EgyptianPantheonCard'
import { GreekPantheonCard } from '../GreekPantheonCard'
import { NorsePantheonCard } from '../NorsePantheonCard'
import styles from './Pantheons.module.scss'

export const Pantheons = () => (
  <section className={styles.section} aria-labelledby="pantheons-title">
    <Container className={styles.inner}>
      <div className={styles.header}>
        <h2 id="pantheons-title" className={styles.title}>
          Обери свій пантеон
        </h2>
        <p className={styles.lead}>
          Три міфології — три світи. Почни з того, що ближче, і знайди своїх героїв.
        </p>
      </div>
      <div className={styles.cards}>
        <GreekPantheonCard />
        <EgyptianPantheonCard />
        <NorsePantheonCard />
      </div>
    </Container>
  </section>
)
