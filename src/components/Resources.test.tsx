/** @vitest-environment jsdom */
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Resources } from './Resources'

describe('Resources', () => {
  it('links to Anyone Can Shine and Rough Trade Gear in a new tab', () => {
    render(<Resources />)

    expect(
      screen.getByRole('heading', { name: /resources/i }),
    ).toBeInTheDocument()

    const shine = screen.getByRole('link', { name: /anyone can shine/i })
    expect(shine).toHaveAttribute('href', 'https://anyonecanshine.com')
    expect(shine).toHaveAttribute('target', '_blank')

    const roughTrade = screen.getByRole('link', { name: /rough trade gear/i })
    expect(roughTrade).toHaveAttribute('href', 'https://www.roughtradegear.com')
    expect(roughTrade).toHaveTextContent('321 E Arenas Rd, Palm Springs, CA')
  })
})
