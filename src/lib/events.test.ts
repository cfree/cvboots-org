import { describe, expect, it } from 'vitest'

import { EVENTS, upcomingEvents } from './events'

const toolShed = EVENTS.filter((event) => event.id === 'tool-shed-sundays')

describe('repeating events', () => {
  it.each([
    ['before the first date', new Date(2026, 11, 31), '2027-01-10'],
    [
      'on the day itself, late at night',
      new Date(2027, 0, 10, 23),
      '2027-01-10',
    ],
    ['the day after the 2nd Sunday', new Date(2027, 0, 11), '2027-01-24'],
    ['skipping a 5th Sunday', new Date(2027, 0, 25), '2027-02-14'],
    ['a month starting on a Sunday', new Date(2027, 7, 1), '2027-08-08'],
    ['across a year end', new Date(2027, 11, 27), '2028-01-09'],
  ])('shows the next 2nd or 4th Sunday: %s', (_, now, expected) => {
    expect(upcomingEvents(toolShed, now).map((e) => e.date)).toEqual([expected])
  })

  it('sorts by the next date alongside one-off events', () => {
    const bluf = { ...toolShed[0], id: 'bluf', repeats: undefined }
    const events = [...toolShed, { ...bluf, date: '2027-01-12' }]

    expect(
      upcomingEvents(events, new Date(2027, 0, 11)).map((e) => e.id),
    ).toEqual(['bluf', 'tool-shed-sundays'])
  })
})
