import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import App from './App'
import Counter from './components/ui/Counter'

describe('App', () => {
  it('renders the main landmarks and has no axe violations', async () => {
    const { container } = render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /find the right hotel faster/i })).toBeInTheDocument()
    expect(screen.getByRole('search', { name: /hotel search/i })).toBeInTheDocument()
    // colour-contrast needs real layout; jsdom has none
    expect(await axe(container, { rules: { 'color-contrast': { enabled: false } } })).toHaveNoViolations()
  })

  it('does not advertise out-of-scope features (BRD v0.2)', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/price.?drop|price alert/i)
    expect(text).not.toMatch(/booking\.com|expedia|airbnb/i)
    expect(text).not.toMatch(/flight/i)
  })
})

describe('Search form', () => {
  it('only searches after a destination is picked from the suggestions', async () => {
    const user = userEvent.setup()
    render(<App />)
    const form = screen.getByRole('search')
    const input = within(form).getByRole('combobox', { name: /where to/i })

    await user.type(input, 'Lisb')
    await user.click(within(form).getByRole('button', { name: /^search/i }))
    expect(within(form).getByText(/choose a destination from the suggestions/i)).toBeInTheDocument()

    await user.clear(input)
    await user.type(input, 'Lisb')
    await user.keyboard('{ArrowDown}{Enter}')
    expect(input).toHaveValue('Lisbon')

    await user.click(within(form).getByRole('button', { name: /^search/i }))
    expect(within(form).getByRole('status')).toHaveTextContent(/Lisbon/)
    // values survive the submit
    expect(input).toHaveValue('Lisbon')
  })

  it("asks for each child's age", async () => {
    const user = userEvent.setup()
    render(<App />)
    const form = screen.getByRole('search')
    await user.click(within(form).getByRole('button', { name: /guests/i }))
    await user.click(within(form).getByRole('button', { name: /more children/i }))
    expect(within(form).getByRole('combobox', { name: /age of child 1/i })).toBeInTheDocument()
  })
})

describe('Sign up', () => {
  it('blocks under-18 registrations with the documented message', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('button', { name: /sign up/i })[0])
    const dialog = screen.getByRole('dialog', { name: /create your account/i })

    await user.type(within(dialog).getByLabelText(/first name/i), 'New')
    await user.type(within(dialog).getByLabelText(/last name/i), 'User')
    await user.type(within(dialog).getByLabelText(/email/i), 'new@example.com')
    await user.type(within(dialog).getByLabelText(/^password/i), 'SecurePass123!')
    await user.type(within(dialog).getByLabelText(/date of birth/i), '2015-06-01')
    await user.click(within(dialog).getByRole('button', { name: /create account/i }))

    expect(within(dialog).getByRole('alert')).toHaveTextContent('You must be at least 18 years old to register')
  })
})

describe('Counter', () => {
  it('always exposes the final value to screen readers', () => {
    render(<Counter value={31} start={false} />)
    expect(screen.getByText('31')).toHaveClass('visually-hidden')
  })
})
