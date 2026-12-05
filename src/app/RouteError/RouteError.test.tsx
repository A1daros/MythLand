import { screen } from '@testing-library/react'
import type { RouteObject } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { renderRoute } from '@/test/renderRoute'
import { RootLayout } from '../RootLayout'
import { RouteError } from './RouteError'

const Broken = () => {
  throw new Error('Boom')
}

// Same shape as the app routes: the page-level boundary sits inside the layout.
const routesWithBrokenPage: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    children: [{ ErrorBoundary: RouteError, children: [{ path: 'broken', Component: Broken }] }],
  },
]

describe('RouteError', () => {
  it('shows an error message inside the layout when a page throws', async () => {
    // React and the router log the thrown error; keep the test output clean.
    vi.spyOn(console, 'error').mockImplementation(() => {})

    renderRoute('/broken', routesWithBrokenPage)

    expect(await screen.findByRole('alert')).toHaveTextContent('Щось пішло не так')
    expect(screen.getByRole('navigation', { name: 'Головне меню' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'На головну' })).toHaveAttribute('href', '/')
  })
})
