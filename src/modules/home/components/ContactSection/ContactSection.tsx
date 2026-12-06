import { Container } from '@/shared/ui/Container'
import { InstagramIcon, MailIcon, TikTokIcon } from '@/shared/ui/icons'
import { ContactForm } from '../ContactForm'
import styles from './ContactSection.module.scss'

const contacts = [
  { href: 'https://instagram.com/', label: 'Instagram · @mythland', Icon: InstagramIcon },
  { href: 'https://tiktok.com/', label: 'TikTok · @mythland', Icon: TikTokIcon },
  { href: 'mailto:hello@example.com', label: 'hello@example.com', Icon: MailIcon },
] as const

export const ContactSection = () => (
  <section id="contact" className={styles.section} aria-labelledby="contact-title">
    <Container className={styles.inner}>
      <div className={styles.intro}>
        <h2 id="contact-title" className={styles.title}>
          Зв’яжіться з нами
        </h2>
        <p className={styles.lead}>
          Питання про фігурку, індивідуальне замовлення чи співпрацю — напишіть, і ми відповімо.
        </p>
        <ul className={styles.contacts}>
          {contacts.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} className={styles.contact}>
                <span className={styles.contactIcon}>
                  <Icon />
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </Container>
  </section>
)
