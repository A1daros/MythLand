import { Link } from 'react-router'
import { Container } from '@/shared/ui/Container'
import { InstagramIcon, MailIcon, TikTokIcon } from '@/shared/ui/icons'
import styles from './Footer.module.scss'

// Placeholder social links until real accounts exist.
const socialLinks = [
  { href: 'https://instagram.com/', label: 'Instagram', Icon: InstagramIcon },
  { href: 'https://tiktok.com/', label: 'TikTok', Icon: TikTokIcon },
  { href: 'mailto:hello@example.com', label: 'Написати на пошту', Icon: MailIcon },
] as const

const linkGroups = [
  {
    title: 'Магазин',
    links: [
      { to: '/figurines', label: 'Фігурки' },
      { to: '/lore', label: 'Міфологія' },
      { to: '/favorites', label: 'Улюблене' },
      { to: '/cart', label: 'Кошик' },
    ],
  },
  {
    title: 'Акаунт',
    links: [
      { to: '/account', label: 'Особистий кабінет' },
      { to: '/account/orders', label: 'Мої замовлення' },
    ],
  },
  {
    title: 'Інформація',
    links: [
      { to: '/terms', label: 'Умови використання' },
      { to: '/privacy', label: 'Політика конфіденційності' },
      { to: '/license', label: 'Ліцензія' },
      { to: '/#contact', label: 'Контакти' },
    ],
  },
] as const

export const Footer = () => (
  <footer className={styles.footer} data-surface="dark">
    <Container className={styles.inner}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            MythLand
          </Link>
          <p className={styles.tagline}>
            3D-друковані фігурки богів і героїв та довідник їхніх міфів.
          </p>
          <ul className={styles.social} aria-label="Ми в соцмережах">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} className={styles.socialLink} aria-label={label}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {linkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title} className={styles.group}>
            <p className={styles.groupTitle}>{group.title}</p>
            {group.links.map((link) => (
              <Link key={link.to} to={link.to} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} MythLand. Усі права захищено.</p>
        <p>Зроблено в Україні</p>
      </div>
    </Container>
  </footer>
)
