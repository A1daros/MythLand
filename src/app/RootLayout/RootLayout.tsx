import { Outlet, useNavigation } from 'react-router'
import { Loader } from '@/shared/ui/Loader'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { useScrollToHash } from './hooks/useScrollToHash'
import styles from './RootLayout.module.scss'

export const RootLayout = () => {
  const navigation = useNavigation()
  const isNavigating = navigation.state === 'loading'
  useScrollToHash()

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main} aria-busy={isNavigating}>
        {isNavigating ? <Loader /> : <Outlet />}
      </main>
      <Footer />
    </div>
  )
}
