import { Link } from 'react-router'
import styles from './EgyptianPantheonCard.module.scss'

const rays = [
  [60, 6, 60, 20],
  [60, 100, 60, 114],
  [6, 60, 20, 60],
  [100, 60, 114, 60],
  [22, 22, 32, 32],
  [88, 88, 98, 98],
  [22, 98, 32, 88],
  [88, 32, 98, 22],
]

export const EgyptianPantheonCard = () => (
  <Link to="/lore/egyptian" className={styles.card}>
    <svg
      className={styles.frieze}
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect className={styles.gold} x="0" y="0" width="300" height="16" />
      <path
        className={styles.night}
        d="M0 16 L10 4 L20 16 L30 4 L40 16 L50 4 L60 16 L70 4 L80 16 L90 4 L100 16 L110 4 L120 16 L130 4 L140 16 L150 4 L160 16 L170 4 L180 16 L190 4 L200 16 L210 4 L220 16 L230 4 L240 16 L250 4 L260 16 L270 4 L280 16 L290 4 L300 16 Z"
      />
    </svg>
    <svg className={styles.sun} viewBox="0 0 120 120" aria-hidden="true">
      <g className={styles.rays}>
        {rays.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <circle className={styles.sunDisc} cx="60" cy="60" r="32" />
      <path
        className={styles.eye}
        d="M44 60c5-7 11-10 16-10s11 3 16 10c-5 7-11 10-16 10s-11-3-16-10Z"
      />
      <circle className={styles.night} cx="60" cy="60" r="4.5" />
    </svg>
    <div className={styles.content}>
      <p className={styles.eyebrow}>Стародавній Єгипет</p>
      <h3 className={styles.title}>Єгипетський пантеон</h3>
      <p className={styles.text}>Сонячний Ра, Анубіс — провідник душ, Ісіда, Осіріс</p>
      <p className={styles.hieroglyphs} aria-hidden="true">
        𓋹𓊽𓂀𓇳𓋹𓊽𓂀
      </p>
    </div>
    <svg
      className={styles.pyramids}
      viewBox="0 0 300 110"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polygon className={styles.sand} points="40,110 120,30 200,110" />
      <polygon className={styles.sandDark} points="120,30 200,110 160,110" />
      <polygon className={styles.sandLight} points="150,110 215,45 280,110" />
      <polygon className={styles.sandShadow} points="215,45 280,110 248,110" />
      <polygon className={styles.sandDark} points="0,110 40,72 80,110" />
      <rect className={styles.sand} x="0" y="106" width="300" height="4" />
    </svg>
  </Link>
)
