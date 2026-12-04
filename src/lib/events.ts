export type CvbaEvent = {
  id: string
  title: string
  /** YYYY-MM-DD, local to the venue */
  date: string
  /** YYYY-MM-DD, last day of a multi-day event */
  endDate?: string
  /** 24-hour HH:MM */
  startTime?: string
  endTime?: string
  venue: string
  address?: string
  image: string
  imageAlt: string
  /** One or two sentences shown on the card */
  summary: string
  /** Full text shown in the details modal; blank lines start new paragraphs */
  description: string
  link?: { label: string; url: string }
  /** Optional second button, shown in outline style next to `link` */
  secondaryLink?: { label: string; url: string }
}

export const EVENTS: Array<CvbaEvent> = [
  {
    id: 'twelve-boots-of-xmas-2026',
    title: 'Twelve Boots of Xmas',
    date: '2026-12-13',
    endDate: '2026-12-24',
    venue: 'Online',
    address: 'Post with #twelvebootsofxmas and tag @cvbootblacks',
    image: '/images/events/2026-12-13_twelve-boots-of-xmas.png',
    imageAlt:
      'Twelve Boots of Xmas flyer: clean one pair of boots every day from December 13 to Christmas Eve. #twelvebootsofxmas',
    summary:
      'Shine one pair of boots a day, December 13 through Christmas Eve, and post it with #twelvebootsofxmas. Bootblacks of every skill level welcome.',
    description: `Last year our own @leather.wx cleaned a pair of boots every day for the twelve days before Xmas. This year we're making it a community event, and we want you in.

Shine one pair a day, December 13–24. Post it on Instagram: before and after, your process, your setup. Tag #twelvebootsofxmas and @cvbootblacks.

Don't have twelve pairs? Borrow your friends'. They get clean boots for the holidays, and you get the practice.

Missed a day? Catch up. Starting late? Jump in. Every pair counts.`,
    link: { label: 'Learn the basics', url: 'https://anyonecanshine.com' },
  },
  {
    id: 'bike-night-2026-10',
    title: 'Bike Night hosted by Satyrs M/C',
    date: '2026-10-09',
    startTime: '19:00',
    endTime: '22:00',
    venue: 'Tool Shed',
    address: '600 E Sunny Dunes Rd, Palm Springs, CA 92264',
    image: '/images/events/2026-10-09_bike-night.png',
    imageAlt:
      'Bike Night flyer: Friday, Oct. 9th, 7–10 PM at Tool Shed, Palm Springs',
    summary:
      'Satyrs M/C takes over the Tool Shed for a night of bikes and leather. Raffle prizes, drink specials, and a CVBA bootblack on hand. Non-riders welcome.',
    description: `Satyrs M/C is hosting Bike Night at the Tool Shed in Palm Springs. Bring your bike, or just come hang out. Non-riders are welcome.

Expect raffle prizes and drink specials all night.

We'll have a CVBA bootblack on hand, so wear your boots and get them shined while you're there.`,
  },
  {
    id: 'boots-and-bullshit-2026-10',
    title: 'Boots & Bullshit',
    date: '2026-10-15',
    startTime: '19:00',
    endTime: '21:00',
    venue: 'Rough Trade Gear',
    address: '321 E Arenas Rd, Palm Springs, CA',
    image: '/images/events/boots-and-bullshit-oct-2026.jpg',
    imageAlt:
      'Boots & Bullshit flyer: Thursday, Oct. 15th, 7–9 PM at Rough Trade Gear, Palm Springs',
    summary:
      'Meet the bootblacks who can get your gear ready for Palm Springs Leather Pride. Special guest Anthony Harmon. No cover charge.',
    description: `This is your chance to meet the bootblacks who can get your gear ready for Palm Springs Leather Pride, Oct 29 – Nov 1.

Special guest, Anthony Harmon, International Mr. Olympus Leather 2017, stepping in to teach chip and scratch repairs on high shines.

Co-hosted by Sky & Kobol. No cover charge. Kits welcome. Don't have one? We'll set you up.

Open to all regardless of race, gender identity or skill level.`,
  },
  {
    id: 'hol-devils-night-2026-10',
    title: "H.O.L-OWEEN: Devil's Night",
    date: '2026-10-30',
    startTime: '21:00',
    endTime: '02:00',
    venue: 'The Sonoran',
    address: '1555 S Palm Canyon Dr, Palm Springs, CA 92264',
    image: '/images/events/2026-10-30_hol-devils-night.jpg',
    imageAlt:
      "House of Leather Devil's Night flyer: 10.30.2026, Palm Springs Leather Pride",
    summary:
      'Your tips count double! Kobol and Sky (Mr. Mister Kink 2027) are bootblacking in the Red Room all night, and H.O.L. matches every dollar to help send Kobol to International Mr. Bootblack 2027.',
    description: `Your tips count double! Kobol and Sky (Mr. Mister Kink 2027) are bootblacking in the Red Room all night, and H.O.L. matches every dollar to help send Kobol to International Mr. Bootblack 2027.

About the party: House of Leather's Palm Springs Leather Pride dance party, with 4 DJs, 4 rooms, 2 outdoor areas, and The Kennel, an all-new pup mosh space. Dress code: leather, kink, fetish & pup gear.

This event sells out in advance, and advance tickets save off the $50 door price.`,
    link: {
      label: 'Get Tickets',
      url: 'https://sickening.events/e/h-o-l-oween-palm-springs-leather-pride-2026-devils',
    },
  },
  {
    id: 'cocktails-and-cowhides-2026-10',
    title: 'Cocktails & Cowhides',
    date: '2026-10-25',
    startTime: '15:00',
    endTime: '18:00',
    venue: 'Smoketree Manor',
    image: '/images/events/2026-10-25_cocktails-and-cowhides.jpg',
    imageAlt:
      'Cocktails & Cowhides flyer: a poolside fundraiser for the Leather Archives & Museum, Sunday, October 25th, 3–6 PM at Smoketree Manor, Cathedral City',
    summary:
      "We'll be on site bootblacking, and a portion of our tips will be donated to the Leather Archives & Museum.",
    description: `Silent auction, charcuterie, cocktails & mocktails, cigars, and community. Leather & gear welcome!

We'll be on site bootblacking, and a portion of our tips will be donated to the Leather Archives & Museum.

RSVP by emailing gary@leatherarchives.org.`,
    link: {
      label: 'RSVP by Email',
      url: 'mailto:gary@leatherarchives.org?subject=RSVP%20for%20Cocktails%20%26%20Cowhides',
    },
  },
  {
    id: 'boots-and-bullshit-2026-12',
    title: 'Boots & Bullshit',
    date: '2026-12-17',
    startTime: '19:00',
    endTime: '21:00',
    venue: 'Off Ramp Leathers',
    address: '650 E Sunny Dunes Rd, Ste 3, Palm Springs, CA',
    image: '/images/events/2026-12-17_boots-and-bullshit.jpg',
    imageAlt:
      'Boots & Bullshit flyer: Thursday, Dec. 17th, 7–9 PM at Off Ramp Leather, Palm Springs',
    summary:
      "Bootblacks take over Off Ramp! We're giving the consignment rack's leather the care it deserves. New to bootblacking? We'll guide you. No cover charge.",
    description: `The Coachella Valley Bootblack Association is giving back at Off Ramp Leathers in Palm Springs.

Every piece on the consignment rack has a history. Someone wore it, lived in it and made memories in it. Now we're giving that leather the care it deserves so it's ready for its next story.

Baby bootblack? This is the perfect place to start. We'll be right there to guide you through cleaning, conditioning and shining, one piece at a time. Already know your way around a kit? Come sharpen your skills and help someone new find theirs.

Connect with your community, honor the history and care for the leather.

Co-hosted by Sky & Kobol. No cover charge. Kits welcome. Don't have one? We'll set you up.

Open to all regardless of race, gender identity or skill level.`,
  },
  {
    id: 'bluf-social-2026-12',
    title: 'BLUF Palm Springs Social',
    date: '2026-12-05',
    startTime: '19:45',
    venue: 'Tool Shed',
    address: '600 E Sunny Dunes Rd, Palm Springs, CA 92264',
    image: '/images/events/2026-12-05_bluf-social.jpg',
    imageAlt:
      'BLUF Palm Springs flyer: black leather engineer boots and a muir cap. Last social of 2026, Saturday, December 5th from 7:45 to late at The Tool Shed, Palm Springs',
    summary:
      "We're bootblacking at BLUF Palm Springs' last social of 2026. Wear your boots and get them shined.",
    description: `Join us at BLUF Palm Springs' last social of 2026, at the Tool Shed from 7:45 PM until late.

The Coachella Valley Bootblack Association will be on site providing our services, so wear your boots and get them shined while you're there.`,
  },
  {
    id: 'gear-xl-2026-12',
    title: 'GEAR XL: Winter Edition',
    date: '2026-12-11',
    startTime: '21:00',
    endTime: '02:00',
    venue: 'The Brass Rail',
    address: '3796 5th Ave, San Diego, CA 92103',
    image: '/images/events/2026-12-11_gear-xl.jpg',
    imageAlt:
      'GEAR XL Winter Edition flyer: DJ Jason James, Friday, Dec. 11th 2026 at The Brass Rail. Bootblack and demos by Mr. Palm Springs Bootblack 2027 Kobol',
    summary:
      'Newly titled Pup Kobol (Mr. Palm Springs Bootblack 2027) returns to the bootblack stand at GEAR XL! Stop by and get your gear shiny.',
    description: `Newly titled Pup Kobol (Mr. Palm Springs Bootblack 2027) returns to the bootblack stand this month! Be sure to stop by and get your gear shiny. Kobol will also be doing bootblack demos throughout the night.

About the party: the last GEAR XL of the year, with DJ Jason James back from Washington, DC, burly GoGos, vendors, and Mr. San Diego Leather 2026 Sal Leon at the clothing check.

Tickets are $18 in advance and $20 at the door.`,
    link: {
      label: 'Get Tickets',
      url: 'https://www.tickettailor.com/events/gearblackoutparty/2538690',
    },
    secondaryLink: {
      label: 'Follow on Instagram',
      url: 'https://www.instagram.com/gear.xl',
    },
  },
]

function parseDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function ordinal(n: number) {
  const suffixes = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0])
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const h = hours % 12 || 12
  return minutes
    ? `${h}:${String(minutes).padStart(2, '0')}${suffix}`
    : `${h}${suffix}`
}

/** e.g. "Sat. Nov. 14th" */
export function formatEventDate(date: string) {
  const d = parseDate(date)
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' })
  const month = d.toLocaleDateString('en-US', { month: 'short' })
  return `${weekday}. ${month}. ${ordinal(d.getDate())}`
}

/** e.g. "Sat. Nov. 14th", or "Sun. Dec. 13th – Thu. Dec. 24th" */
export function formatEventDates(event: CvbaEvent) {
  const start = formatEventDate(event.date)
  return event.endDate ? `${start} – ${formatEventDate(event.endDate)}` : start
}

/** e.g. "7PM – 10PM" */
export function formatEventTime(event: CvbaEvent) {
  if (!event.startTime) return ''
  const start = formatTime(event.startTime)
  return event.endTime ? `${start} – ${formatTime(event.endTime)}` : start
}

/** Events happening (or still running) today or later, soonest first. */
export function upcomingEvents(events: Array<CvbaEvent>, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return events
    .filter((event) => parseDate(event.endDate ?? event.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
}
