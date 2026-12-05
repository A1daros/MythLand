import { useParams } from 'react-router'

export const CharacterPage = () => {
  const { pantheon, slug } = useParams()

  return (
    <section>
      <h1>{`Персонаж: ${slug}`}</h1>
      <p>Пантеон: {pantheon}</p>
    </section>
  )
}
