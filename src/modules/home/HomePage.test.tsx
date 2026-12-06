import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '@/test/renderRoute'

const renderHome = async () => {
  const result = renderRoute('/')
  await screen.findByRole('heading', { level: 1, name: 'Боги й герої, яких можна взяти в руки' })
  return result
}

const getHeaderLink = (name: RegExp) =>
  within(screen.getByRole('banner')).getByRole('link', { name })

describe('HomePage', () => {
  it('links the hero to the catalog, the lore guide and the featured figurine', async () => {
    await renderHome()

    expect(screen.getByRole('link', { name: 'До каталогу' })).toHaveAttribute('href', '/figurines')
    expect(screen.getByRole('link', { name: 'Читати міфи' })).toHaveAttribute('href', '/lore')
    expect(
      screen.getByRole('img', { name: 'Фігурка Зевса Громовержця' }).closest('a'),
    ).toHaveAttribute('href', '/figurines/zeus-thunderer')
  })

  it('makes each pantheon card a single link to its pantheon page', async () => {
    await renderHome()

    const section = screen.getByRole('region', { name: 'Обери свій пантеон' })
    expect(within(section).getByRole('link', { name: /Грецький пантеон/ })).toHaveAttribute(
      'href',
      '/lore/greek',
    )
    expect(within(section).getByRole('link', { name: /Єгипетський пантеон/ })).toHaveAttribute(
      'href',
      '/lore/egyptian',
    )
    expect(within(section).getByRole('link', { name: /Скандинавський пантеон/ })).toHaveAttribute(
      'href',
      '/lore/norse',
    )
    expect(within(section).getAllByRole('link')).toHaveLength(3)
  })

  it('shows four popular figurines from the API', async () => {
    await renderHome()

    const section = screen.getByRole('region', { name: 'Популярні фігурки' })
    expect(await within(section).findAllByRole('article')).toHaveLength(4)
    expect(within(section).getByRole('link', { name: 'Усі фігурки' })).toHaveAttribute(
      'href',
      '/figurines',
    )
  })

  it('toggles a favorite and shows the count in the header', async () => {
    const { user } = await renderHome()
    const addZeus = await screen.findByRole('button', {
      name: 'Додати «Зевс Громовержець» в улюблене',
    })
    expect(getHeaderLink(/^Улюблене/)).toHaveAccessibleName('Улюблене, 0 шт.')

    await user.click(addZeus)

    const removeZeus = screen.getByRole('button', {
      name: 'Прибрати «Зевс Громовержець» з улюбленого',
    })
    expect(removeZeus).toHaveAttribute('aria-pressed', 'true')
    expect(getHeaderLink(/^Улюблене/)).toHaveAccessibleName('Улюблене, 1 шт.')

    await user.click(removeZeus)

    expect(getHeaderLink(/^Улюблене/)).toHaveAccessibleName('Улюблене, 0 шт.')
  })

  it('adds figurines to the cart and shows the count in the header', async () => {
    const { user, router } = await renderHome()
    await user.click(await screen.findByRole('button', { name: 'Додати «Одін» у кошик' }))
    await user.click(screen.getByRole('button', { name: 'Додати «Анубіс» у кошик' }))

    expect(getHeaderLink(/^Кошик/)).toHaveAccessibleName('Кошик, 2 шт.')
    expect(router.state.location.pathname).toBe('/')
  })

  it('links the story section to the myth and the figurine', async () => {
    await renderHome()

    const section = screen.getByRole('region', { name: 'Кожна фігурка — це історія' })
    expect(within(section).getByRole('link', { name: 'Читати про Зевса' })).toHaveAttribute(
      'href',
      '/lore/greek/zeus',
    )
    expect(within(section).getByRole('link', { name: 'Фігурка Зевса' })).toHaveAttribute(
      'href',
      '/figurines/zeus-thunderer',
    )
    expect(
      within(section)
        .getByRole('img', { name: /Міф про Зевса/ })
        .closest('a'),
    ).toHaveAttribute('href', '/lore/greek/zeus')
  })
})
