
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import Home from './Home'

afterEach(() => {
  cleanup()
})

describe('Home Page', () => {
  it('displays the welcome heading', () => {
    render(<Home />)

    expect(
      screen.getByRole('heading', { name: 'Welcome To My Portfolio' })
    ).toBeInTheDocument()
  })

  it('displays the introduction', () => {
    render(<Home />)

    expect(
      screen.getByText(/Hi, I'm Michael Borromeo/)
    ).toBeInTheDocument()
  })

  it('displays the profile image', () => {
    render(<Home />)

    expect(
      screen.getByAltText('Profile image')
    ).toBeInTheDocument()
  })
})
