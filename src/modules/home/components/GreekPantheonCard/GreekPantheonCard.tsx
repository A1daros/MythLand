import { Link } from 'react-router'
import styles from './GreekPantheonCard.module.scss'

const flutes = [12, 25, 38, 62, 75, 88]

export const GreekPantheonCard = () => (
  <Link to="/lore/greek" className={styles.card}>
    <svg className={styles.capital} viewBox="0 0 300 74" aria-hidden="true">
      <rect className={styles.marbleShade} x="0" y="0" width="300" height="12" />
      <rect className={styles.marble} x="22" y="12" width="256" height="24" />
      {[30, 270].map((cx) => (
        <g key={cx}>
          <circle className={styles.marble} cx={cx} cy="38" r="22" />
          <circle className={styles.outline} cx={cx} cy="38" r="13" />
          <circle className={styles.lineFill} cx={cx} cy="38" r="5" />
        </g>
      ))}
      <rect className={styles.marbleShade} x="40" y="60" width="220" height="14" />
    </svg>
    <div className={styles.shaft}>
      <svg
        className={styles.flutes}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {flutes.map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="100" vectorEffect="non-scaling-stroke" />
        ))}
        <path
          className={styles.vein}
          d="M20 8 C 35 22, 30 34, 48 46 S 70 70, 82 92"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className={styles.content}>
        <svg className={styles.bolt} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13L13.5 2Z" />
        </svg>
        <p className={styles.inscription} aria-hidden="true">
          ΘΕΟΙ ΚΑΙ ΗΡΩΕΣ
        </p>
        <p className={styles.eyebrow}>Давня Греція</p>
        <h3 className={styles.title}>Грецький пантеон</h3>
        <p className={styles.text}>Зевс-громовержець, Афіна, Посейдон, Геракл</p>
      </div>
    </div>
    <svg className={styles.base} viewBox="0 0 300 48" aria-hidden="true">
      <rect className={styles.marbleShade} x="32" y="0" width="236" height="12" rx="6" />
      <rect className={styles.marble} x="16" y="12" width="268" height="14" />
      <rect className={styles.marbleShade} x="0" y="26" width="300" height="22" />
      <path
        className={styles.meander}
        d="M2 44V30H16V41H8V35H12 M22 44V30H36V41H28V35H32 M42 44V30H56V41H48V35H52 M62 44V30H76V41H68V35H72 M82 44V30H96V41H88V35H92 M102 44V30H116V41H108V35H112 M122 44V30H136V41H128V35H132 M142 44V30H156V41H148V35H152 M162 44V30H176V41H168V35H172 M182 44V30H196V41H188V35H192 M202 44V30H216V41H208V35H212 M222 44V30H236V41H228V35H232 M242 44V30H256V41H248V35H252 M262 44V30H276V41H268V35H272 M282 44V30H296V41H288V35H292"
      />
    </svg>
  </Link>
)
