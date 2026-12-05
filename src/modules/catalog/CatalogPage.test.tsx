import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '@/mocks/server'
import { apiUrl } from '@/shared/api'
import { renderRoute } from '@/test/renderRoute'

describe('CatalogPage', () => {
  it('lists figurines with links, prices and old prices', async () => {
    renderRoute('/figurines')

    const zeus = await screen.findByRole('link', { name: 'Зевс Громовержець' })
    expect(zeus).toHaveAttribute('href', '/figurines/zeus-thunderer')

    const items = screen.getAllByRole('listitem').filter((item) => within(item).queryByRole('link'))
    const zeusItem = items.find((item) => within(item).queryByText('Зевс Громовержець'))!
    expect(zeusItem).toHaveTextContent(/від 1\s450\s₴/)
    expect(within(zeusItem).getByLabelText(/Стара ціна 1\s700\s₴/)).toBeInTheDocument()

    const athenaItem = items.find((item) => within(item).queryByText('Афіна'))!
    expect(within(athenaItem).queryByLabelText(/Стара ціна/)).not.toBeInTheDocument()
  })

  it('shows an empty state when there are no figurines', async () => {
    server.use(http.get(apiUrl('/figurines'), () => HttpResponse.json({ items: [] })))

    renderRoute('/figurines')

    expect(await screen.findByText('Фігурок поки немає.')).toBeInTheDocument()
  })

  it('shows an error and loads again on retry', async () => {
    server.use(
      http.get(apiUrl('/figurines'), () => new HttpResponse(null, { status: 500 }), { once: true }),
    )

    const { user } = renderRoute('/figurines')

    expect(await screen.findByRole('alert')).toHaveTextContent('Не вдалося завантажити фігурки.')

    await user.click(screen.getByRole('button', { name: 'Спробувати ще раз' }))

    expect(await screen.findByRole('link', { name: 'Афіна' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
