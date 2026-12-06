import clsx from 'clsx'
import { Link, NavLink } from 'react-router'
import { useCartCount } from '@/features/cart'
import { useFavoritesCount } from '@/features/favorites'
import { Container } from '@/shared/ui/Container'
import { CartIcon, HeartIcon } from '@/shared/ui/icons'
import styles from './Header.module.scss'

const navItems = [
  { to: '/figurines', label: 'Фігурки' },
  { to: '/lore', label: 'Міфологія' },
] as const

export const Header = () => {
  const favoritesCount = useFavoritesCount()
  const cartCount = useCartCount()

  return (
    <header className={styles.header} data-surface="dark">
      <Container className={styles.inner}>
        <Link to="/" className={styles.logo}>
          MythLand
        </Link>
        <nav aria-label="Головне меню" className={styles.nav}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.to} className={styles.navItem}>
                <NavLink to={item.to} className={styles.navLink}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className={styles.navItem}>
              <Link to={{ pathname: '/', hash: 'contact' }} className={styles.navLink}>
                Контакти
              </Link>
            </li>
            <li className={clsx(styles.navItem, styles.actions)}>
              <Link
                to="/favorites"
                className={styles.iconLink}
                aria-label={`Улюблене, ${favoritesCount} шт.`}
              >
                <HeartIcon />
                {favoritesCount > 0 && (
                  <span className={styles.badge} aria-hidden="true">
                    {favoritesCount}
                  </span>
                )}
              </Link>
              <Link to="/cart" className={styles.iconLink} aria-label={`Кошик, ${cartCount} шт.`}>
                <CartIcon />
                {cartCount > 0 && (
                  <span className={styles.badge} aria-hidden="true">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  )
}
