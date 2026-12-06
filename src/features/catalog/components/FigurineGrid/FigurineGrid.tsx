import type { FigurineSummary } from '../../schemas'
import { FigurineCard } from '../FigurineCard'
import styles from './FigurineGrid.module.scss'

type FigurineGridProps = {
  figurines: FigurineSummary[]
}

export const FigurineGrid = ({ figurines }: FigurineGridProps) => (
  <ul className={styles.list}>
    {figurines.map((figurine) => (
      <li key={figurine.id} className={styles.item}>
        <FigurineCard figurine={figurine} />
      </li>
    ))}
  </ul>
)
