import { useParams } from 'react-router'
import { PageContent } from '@/shared/ui/PageContent'

export const CharacterPage = () => {
  const { pantheon, slug } = useParams()

  return (
    <PageContent>
      <h1>{`Персонаж: ${slug}`}</h1>
      <p>Пантеон: {pantheon}</p>
    </PageContent>
  )
}
