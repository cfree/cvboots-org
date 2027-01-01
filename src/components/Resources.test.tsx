/** @vitest-environment jsdom */
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Resources } from './Resources'

describe('Resources', () => {
  it('shows the section heading and subhead', () => {
    render(<Resources />)

    expect(
      screen.getByRole('heading', { name: 'Resources.' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Guides, tools, and supplies.')).toBeInTheDocument()
  })

  it.each([
    ['Anyone Can Shine', 'Explore the site', 'https://anyonecanshine.com'],
    ['Boot Q', 'Learn about Boot Q', 'https://bootq.app/about'],
    ['Rough Trade Gear', 'Visit shop', 'https://roughtradegear.com'],
    ['Saderma Leather', 'Visit shop', 'https://saderma.net'],
  ])('links to %s in a new tab', (name, label, url) => {
    render(<Resources />)

    expect(screen.getByRole('heading', { name })).toBeInTheDocument()

    const link = screen.getByRole('link', { name: `${label}: ${name}` })
    expect(link).toHaveTextContent(`${label} →`)
    expect(link).toHaveAttribute('href', url)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('shows the city and street address for physical shops', () => {
    render(<Resources />)

    expect(screen.getByText(/· Palm Springs/)).toBeInTheDocument()
    expect(
      screen.getByText('321 E Arenas Rd, Palm Springs, CA'),
    ).toBeInTheDocument()
    expect(screen.getByText(/· Los Angeles/)).toBeInTheDocument()
    expect(
      screen.getByText('1000 N Western Ave, Los Angeles, CA 90029'),
    ).toBeInTheDocument()
  })
})
