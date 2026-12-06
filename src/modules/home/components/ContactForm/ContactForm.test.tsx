import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '@/mocks/server'
import { apiUrl } from '@/shared/api'
import { renderRoute } from '@/test/renderRoute'

const renderContactForm = async () => {
  const result = renderRoute('/')
  const section = await screen.findByRole('region', { name: 'Зв’яжіться з нами' })
  return { ...result, form: within(section) }
}

describe('ContactForm', () => {
  it('shows an error under each invalid field and marks it invalid', async () => {
    const { user, form } = await renderContactForm()

    await user.type(form.getByLabelText('Email'), 'anna@')
    await user.click(form.getByRole('button', { name: 'Надіслати' }))

    const name = form.getByLabelText('Ім’я')
    const email = form.getByLabelText('Email')
    const message = form.getByLabelText('Повідомлення')
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveAccessibleDescription('Вкажіть ім’я (щонайменше 2 символи)')
    expect(email).toHaveAccessibleDescription('Вкажіть коректний email')
    expect(message).toHaveAccessibleDescription('Напишіть повідомлення (щонайменше 10 символів)')
  })

  it('sends the message, clears the form and confirms', async () => {
    let body: unknown
    server.use(
      http.post(apiUrl('/contact'), async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ id: 'msg-1' }, { status: 201 })
      }),
    )
    const { user, form } = await renderContactForm()

    await user.type(form.getByLabelText('Ім’я'), 'Анна')
    await user.type(form.getByLabelText('Email'), 'anna@example.com')
    await user.type(form.getByLabelText('Повідомлення'), 'Чи буде фігурка Персея?')
    await user.click(form.getByRole('button', { name: 'Надіслати' }))

    expect(await form.findByText(/Повідомлення надіслано/)).toBeInTheDocument()
    expect(body).toEqual({
      name: 'Анна',
      email: 'anna@example.com',
      message: 'Чи буде фігурка Персея?',
    })
    expect(form.getByLabelText('Ім’я')).toHaveValue('')
    expect(form.getByLabelText('Email')).not.toHaveAttribute('aria-invalid', 'true')
  })

  it('shows an error when sending fails and keeps the text', async () => {
    server.use(http.post(apiUrl('/contact'), () => new HttpResponse(null, { status: 500 })))
    const { user, form } = await renderContactForm()

    await user.type(form.getByLabelText('Ім’я'), 'Анна')
    await user.type(form.getByLabelText('Email'), 'anna@example.com')
    await user.type(form.getByLabelText('Повідомлення'), 'Чи буде фігурка Персея?')
    await user.click(form.getByRole('button', { name: 'Надіслати' }))

    expect(await form.findByRole('alert')).toHaveTextContent('Не вдалося надіслати повідомлення')
    expect(form.getByLabelText('Повідомлення')).toHaveValue('Чи буде фігурка Персея?')
  })
})
