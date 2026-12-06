import { Link } from 'react-router'
import styles from './NorsePantheonCard.module.scss'

export const NorsePantheonCard = () => (
  <Link to="/lore/norse" className={styles.card}>
    <div className={styles.frame}>
      <p className={styles.runes} aria-hidden="true">
        ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ
      </p>
      <svg className={styles.valknut} viewBox="0 0 100 88" aria-hidden="true">
        <polygon points="10,80 32,42 54,80" />
        <polygon points="46,80 68,42 90,80" />
        <polygon points="28,56 50,18 72,56" />
      </svg>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Скандинавія</p>
        <h3 className={styles.title}>Скандинавський пантеон</h3>
        <p>Одін Всебатько, Тор, Локі, Фрейя</p>
      </div>
      <p className={styles.runes} aria-hidden="true">
        ᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ
      </p>
    </div>
  </Link>
)
