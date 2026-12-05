import clsx from 'clsx'
import { Link, NavLink, Outlet, useNavigation } from 'react-router'
import { Loader } from '@/shared/ui/Loader'
import styles from './RootLayout.module.scss'

const navItems = [
  { to: '/figurines', label: 'Фігурки' },
  { to: '/lore', label: 'Міфологія' },
  { to: '/cart', label: 'Кошик' },
] as const

export const RootLayout = () => {
  const navigation = useNavigation()
  const isNavigating = navigation.state === 'loading'

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link to="/" className={styles.logo}>
            MythLand
          </Link>
          <nav aria-label="Головне меню">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className={clsx(styles.main, styles.container)} aria-busy={isNavigating}>
        {isNavigating ? <Loader /> : <Outlet />}
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>© MythLand</div>
      </footer>
    </div>
  )
}
