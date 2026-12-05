import { Link } from 'react-router'

export const NotFoundPage = () => (
  <section>
    <h1>Сторінку не знайдено</h1>
    <p>Такої сторінки немає. Можливо, посилання застаріло.</p>
    <Link to="/">На головну</Link>
  </section>
)
