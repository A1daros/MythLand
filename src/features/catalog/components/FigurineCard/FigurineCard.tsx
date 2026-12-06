import { Link } from 'react-router'
import { useCartStore } from '@/features/cart'
import { useFavoritesStore, useIsFavorite } from '@/features/favorites'
import { getPantheonName } from '@/features/lore'
import { formatPrice } from '@/shared/lib'
import { Button } from '@/shared/ui/Button'
import { CartIcon, HeartFilledIcon, HeartIcon } from '@/shared/ui/icons'
import { PhotoPlaceholder } from '@/shared/ui/PhotoPlaceholder'
import type { FigurineSummary } from '../../schemas'
import styles from './FigurineCard.module.scss'

type FigurineCardProps = {
  figurine: FigurineSummary
}

export const FigurineCard = ({ figurine }: FigurineCardProps) => {
  const isFavorite = useIsFavorite(figurine.id)
  const toggleFavorite = useFavoritesStore((state) => state.toggle)
  const addToCart = useCartStore((state) => state.add)
  const { amount, oldAmount } = figurine.priceFrom

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <PhotoPlaceholder alt={figurine.image.alt} className={styles.photo} />
      </div>
      <button
        type="button"
        className={styles.favorite}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Прибрати «${figurine.name}» з улюбленого`
            : `Додати «${figurine.name}» в улюблене`
        }
        onClick={() => toggleFavorite(figurine.id)}
      >
        {isFavorite ? <HeartFilledIcon /> : <HeartIcon />}
      </button>
      <p className={styles.pantheon}>{getPantheonName(figurine.pantheon)}</p>
      <h3 className={styles.title}>
        <Link to={`/figurines/${figurine.slug}`} className={styles.link}>
          {figurine.name}
        </Link>
      </h3>
      <div className={styles.footer}>
        <p className={styles.price}>
          <span className={styles.amount}>від {formatPrice(amount)}</span>
          {oldAmount !== null && (
            <del className={styles.oldAmount} aria-label={`Стара ціна ${formatPrice(oldAmount)}`}>
              {formatPrice(oldAmount)}
            </del>
          )}
        </p>
        <Button
          variant="secondary"
          className={styles.cartButton}
          aria-label={`Додати «${figurine.name}» у кошик`}
          onClick={() => addToCart(figurine.id)}
        >
          <CartIcon size={18} />У кошик
        </Button>
      </div>
    </article>
  )
}
