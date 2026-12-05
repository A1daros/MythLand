import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

// Smoke test: proves the test setup (jsdom, Testing Library, jest-dom matchers) works.
describe('App', () => {
  it('renders the site heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'MythLand' })).toBeInTheDocument()
  })
})
