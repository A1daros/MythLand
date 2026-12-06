import { Container } from '@/shared/ui/Container'
import { CubeIcon, GridIcon, TruckIcon } from '@/shared/ui/icons'
import styles from './Benefits.module.scss'

const benefits = [
  {
    Icon: CubeIcon,
    title: 'Точний 3D-друк',
    text: 'Дрібні деталі обладунків, облич і символів — кожну фігурку друкуємо під замовлення.',
  },
  {
    Icon: GridIcon,
    title: 'Різноманіття в традиційному стилі',
    text: 'Боги й герої різних пантеонів у класичній міфологічній манері — різних розмірів і форматів.',
  },
  {
    Icon: TruckIcon,
    title: 'Доставка Новою Поштою',
    text: 'Відправляємо по всій Україні у відділення або поштомат.',
  },
] as const

export const Benefits = () => (
  <section className={styles.section} aria-labelledby="benefits-title" data-surface="dark">
    <Container className={styles.inner}>
      <h2 id="benefits-title" className={styles.title}>
        Чому MythLand
      </h2>
      <ul className={styles.list}>
        {benefits.map(({ Icon, title, text }) => (
          <li key={title} className={styles.item}>
            <Icon size={36} className={styles.icon} strokeWidth={1.5} />
            <h3 className={styles.itemTitle}>{title}</h3>
            <p className={styles.itemText}>{text}</p>
          </li>
        ))}
      </ul>
    </Container>
  </section>
)
