import { useParams } from 'react-router'

export const FigurinePage = () => {
  const { slug } = useParams()

  return (
    <section>
      <h1>{`Фігурка: ${slug}`}</h1>
    </section>
  )
}
