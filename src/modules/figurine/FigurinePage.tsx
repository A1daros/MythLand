import { useParams } from 'react-router'
import { PageContent } from '@/shared/ui/PageContent'

export const FigurinePage = () => {
  const { slug } = useParams()

  return (
    <PageContent>
      <h1>{`Фігурка: ${slug}`}</h1>
    </PageContent>
  )
}
