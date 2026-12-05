import { Link } from 'react-router'
import { useFigurines } from '@/features/catalog'
import { formatPrice } from '@/shared/lib'
import { Loader } from '@/shared/ui/Loader'

export const CatalogPage = () => {
  const { data, isPending, isError, refetch } = useFigurines()

  return (
    <section>
      <h1>Каталог фігурок</h1>

      {isPending && <Loader label="Завантажуємо фігурки…" />}

      {isError && (
        <div role="alert">
          <p>Не вдалося завантажити фігурки.</p>
          <button type="button" onClick={() => refetch()}>
            Спробувати ще раз
          </button>
        </div>
      )}

      {data && data.items.length === 0 && <p>Фігурок поки немає.</p>}

      {data && data.items.length > 0 && (
        <ul>
          {data.items.map((figurine) => (
            <li key={figurine.id}>
              <Link to={`/figurines/${figurine.slug}`}>{figurine.name}</Link>{' '}
              <span>від {formatPrice(figurine.priceFrom.amount)}</span>
              {figurine.priceFrom.oldAmount !== null && (
                <>
                  {' '}
                  <del aria-label={`Стара ціна ${formatPrice(figurine.priceFrom.oldAmount)}`}>
                    {formatPrice(figurine.priceFrom.oldAmount)}
                  </del>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
