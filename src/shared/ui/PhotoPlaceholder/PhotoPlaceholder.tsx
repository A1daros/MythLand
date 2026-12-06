import clsx from 'clsx'
import { ImageIcon } from '@/shared/ui/icons'
import styles from './PhotoPlaceholder.module.scss'

type PhotoPlaceholderProps = {
  /** Accessible description of the future photo, used as its alt text. */
  alt: string
  caption?: string
  tone?: 'light' | 'dark'
  className?: string
}

// Stands in for product photos until real images (renders from Blender) exist.
export const PhotoPlaceholder = ({
  alt,
  caption,
  tone = 'light',
  className,
}: PhotoPlaceholderProps) => (
  <div role="img" aria-label={alt} className={clsx(styles.placeholder, styles[tone], className)}>
    <ImageIcon size={48} />
    {caption && <span className={styles.caption}>{caption}</span>}
  </div>
)
