import styles from './Loader.module.scss'

type LoaderProps = {
  label?: string
}

export const Loader = ({ label = 'Завантаження…' }: LoaderProps) => (
  <div className={styles.loader} role="status">
    <span className={styles.spinner} aria-hidden="true" />
    <span className={styles.label}>{label}</span>
  </div>
)
