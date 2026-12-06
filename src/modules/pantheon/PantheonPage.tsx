import { useParams } from 'react-router'
import { PageContent } from '@/shared/ui/PageContent'

export const PantheonPage = () => {
  const { pantheon } = useParams()

  return (
    <PageContent>
      <h1>{`Пантеон: ${pantheon}`}</h1>
    </PageContent>
  )
}
