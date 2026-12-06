import { Link } from 'react-router'
import { PageContent } from '@/shared/ui/PageContent'

export const NotFoundPage = () => (
  <PageContent>
    <h1>Сторінку не знайдено</h1>
    <p>Такої сторінки немає. Можливо, посилання застаріло.</p>
    <Link to="/">На головну</Link>
  </PageContent>
)
