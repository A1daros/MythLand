import { useParams } from 'react-router'

export const PantheonPage = () => {
  const { pantheon } = useParams()

  return (
    <section>
      <h1>{`Пантеон: ${pantheon}`}</h1>
    </section>
  )
}
