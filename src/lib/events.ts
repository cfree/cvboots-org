export type CvbaEvent = {
  id: string
  title: string
  /** YYYY-MM-DD, local to the venue. For a repeating event, the first date. */
  date: string
  /** Repeats monthly, e.g. weekday 0 (Sunday), weeks [2, 4] = 2nd & 4th Sundays */
  repeats?: { weekday: number; weeks: Array<number> }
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
    id: 'tool-shed-sundays',
    title: 'Sunday Beer Bust',
    date: '2027-01-10',
    repeats: { weekday: 0, weeks: [2, 4] },
    startTime: '15:00',
    endTime: '18:00',
    venue: 'Tool Shed',
    address: '600 E Sunny Dunes Rd, Palm Springs, CA 92264',
    image: '/images/events/tool-shed-sunday-beer-bust.jpg',
    imageAlt:
      'Tool Shed Sunday Beer Bust flyer: all day, 10AM to 2AM, with DJ Mixie, at 600 E. Sunny Dunes Rd, Palm Springs',
    summary:
      "We're at the Tool Shed on the 2nd and 4th Sunday of every month. Wear your boots and get them shined.",
    description: `Find us at the Tool Shed's Sunday Beer Bust in Palm Springs on the 2nd and 4th Sunday of every month. Beer Bust goes all day, 10 AM to 2 AM, and the Coachella Valley Bootblack Association will be on site from 3 to 6 PM.

Wear your boots and get them shined while you're there.`,
    link: {
      label: 'Visit Tool Shed',
      url: 'https://www.pstoolshed.com/index.html',
    },
  },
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
    id: 'bluf-social-2027-01',
    title: 'BLUF Palm Springs Social',
    date: '2027-01-02',
    startTime: '19:45',
    venue: 'Tool Shed',
    address: '600 E Sunny Dunes Rd, Palm Springs, CA 92264',
    image: '/images/events/2027-01-02_bluf-social.jpg',
    imageAlt:
      'BLUF Palm Springs flyer: four men in black leather jackets, breeches, and tall boots talking in a circle. New Years Weekend, Saturday, January 2nd, 2027, from 7:45pm to late at The Tool Shed',
    summary:
      "Keep the New Year's celebration going with BLUF Palm Springs. Wear your boots and we'll get them shined.",
    description: `Keep the celebration going at BLUF Palm Springs' New Year's weekend social, at the Tool Shed from 7:45 PM until late.

The Coachella Valley Bootblack Association will be on site providing our services, so wear your boots and start 2027 with a fresh shine.`,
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
  {
    id: 'for-the-love-of-leather-2027',
    title: 'For the Love of Leather',
    date: '2027-02-13',
    endDate: '2027-02-14',
    venue: 'ANIMAL',
    address: '428 S Hewitt St, Los Angeles, CA 90013',
    image: '/images/events/2027-02-13_for-the-love-of-leather.jpg',
    imageAlt:
      'For the Love of Leather flyer: a winged black boot with red laces holding a bow and arrow. February 13–14 at ANIMAL. Vendors, bootblacking, workshops, meet n greet, cigar party',
    summary:
      "Two days of bootblacking, leather education, and community in LA over Valentine's weekend. Saturday is free.",
    description: `The Los Angeles Bootblack Collective presents a Valentine's weekend of bootblacking, leather education, and community at ANIMAL in Los Angeles. All experience levels are welcome.

Saturday, February 13, 6–10 PM: Meet & Greet and Vendor Market, with music from DJ Amante. Free and open to everyone, no ticket needed.

Sunday, February 14, noon–6 PM: Bootblack and leather education sessions. Ticket required.

Sunday, February 14, 8 PM: Boots, Cigar & Chocolate Party. Ticket required.

Sunday tickets: the full package is $65 ($50 early bird through January 11) and includes the education sessions, the party, and a starter bootblack kit. The education pass and the party pass are $30 each.

The schedule is tentative, so check the ticket page for updates.`,
    link: {
      label: 'Get Tickets',
      url: 'https://events.humanitix.com/for-the-love-of-leather/tickets',
    },
  },
  {
    id: 'house-of-bears-2027',
    title: 'House of Bears',
    date: '2027-02-20',
    startTime: '21:00',
    endTime: '02:00',
    venue: 'The Sonoran',
    address: '1555 S Palm Canyon Dr, Palm Springs, CA 92264',
    image: '/images/events/2027-02-20_house-of-bears.jpg',
    imageAlt:
      'House of Leather presents House of Bears flyer: Palm Springs Bear Weekend 2027, February 20th, with bootblack Sky Russell, co-founder of Coachella Valley Bootblack Association',
    summary:
      "We're bootblacking at House of Leather's Bear Week dance party. Find us in the Red Room and get your boots shined.",
    description: `House of Leather (H.O.L) presents House of Bears, its Palm Springs Bear Week 2027 dance party at The Sonoran.

The Coachella Valley Bootblack Association will be providing our services in the Red Room, with Sky Russell (Mr. Mister Kink 2026) and Brawn on the stand. Wear your boots and get them shined.

About the party: special guest DJ Tony Ruiz with Matt Consola in the Main Room, Moody and Either of Us in the Manhole Room, plus leather and fetish vendors, a pup mosh area, and an outdoor cigar area. Dress code is leather, kink, fetish, pup gear, or whatever makes you feel sexy.

Advance tickets start at $25 while supplies last, or $50 at the door. 21+.`,
    link: {
      label: 'Get Tickets',
      url: 'https://sickening.events/e/hob2027',
    },
  },
  {
    id: 'oasis-2027-01',
    title: "Oasis: A Benefit for Martha's Village",
    date: '2027-01-21',
    startTime: '19:00',
    endTime: '21:00',
    venue: 'The Social Cafe and Lounge',
    address: '2825 E Tahquitz Canyon Way, Bldg C, Palm Springs, CA 92262',
    image: '/images/events/2027-01-21_oasis.jpg',
    imageAlt:
      "Oasis save the date: A Palm Springs Benefit for Martha's Village. Thursday, Jan 21, 2027, 7:00pm to 9:00pm at The Social Cafe and Lounge",
    summary:
      "We're teaming up with local titleholders to raise money for the teen youth at Martha's Village. Silent auction, DJ, and boot shines.",
    description: `The Coachella Valley Bootblack Association is teaming up with local titleholders to support those in need. Come hang out, meet new people, and help us raise money for the teen youth at Martha's Village.

Bid on one-of-a-kind baskets in our silent auction, each put together by one of our hosts.

Your hosts:
Bunny, Mr. Hunters Leather 2028
George, Mr. CMEN 2027
Jewells, Mister Palm Springs Spirit of Indulgence Leather 2027
Kobol, Mr. Palm Springs Bootblack 2027, CVBA Co-founder
Rodolfo, Mr. Cachondo 2026
Rory, Mr. Palm Springs Leather 2027
Sky, CVBA Co-founder

There will be a DJ, a cigar area with bootblacking services, and an open kitchen serving pizza, wings, pretzels, and sliders. The bar has beer, wine, and agave-based alcohol, plus a special mocktail menu.`,
    link: {
      label: 'RSVP on Partiful',
      url: 'https://partiful.com/e/ymPVI4zbuMa7dLsTgMHe',
    },
  },
  {
    id: 'eagle-la-mr-leather-2027',
    title: 'Eagle LA Mr Leather Contest',
    date: '2027-01-08',
    endDate: '2027-01-09',
    venue: 'Eagle LA',
    address: '4219 Santa Monica Blvd, Los Angeles, CA',
    image: '/images/events/2027-01-08_eagle-la-mr-leather.jpg',
    imageAlt:
      'Eagle LA Mr Leather Contest 2027 flyer: SoCal Embers Cigar Social meet and greet, Friday, Jan 8 at 9PM, no cover. Contest Saturday, Jan 9, 8PM to 2AM, $8 cover',
    summary:
      "CVBA's Kobol is bootblacking both nights: Friday's cigar social and Saturday's contest. Get your boots shined.",
    description: `Eagle LA crowns its Mr Leather 2027, and CVBA co-founder Kobol (Mr. Palm Springs Bootblack 2027) will be bootblacking both nights. Wear your boots and get them shined.

Friday, January 8, 9 PM: Meet & Greet and SoCal Embers Cigar Social. No cover.

Saturday, January 9, 8 PM–2 AM: Eagle LA Mr Leather Contest 2027. $8 cover.

For contest details and applications, contact Charlie@EagleLA.com.`,
    link: {
      label: 'Visit Eagle LA',
      url: 'https://eaglela.com/home/',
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

/** The first date of a repeating event that is on or after `from`. */
function nextRepeat(
  { weekday, weeks }: NonNullable<CvbaEvent['repeats']>,
  from: Date,
) {
  const day = new Date(from)
  // Days 1–7 of a month are each weekday's 1st, 8–14 its 2nd, and so on.
  while (
    day.getDay() !== weekday ||
    !weeks.includes(Math.ceil(day.getDate() / 7))
  ) {
    day.setDate(day.getDate() + 1)
  }
  const month = String(day.getMonth() + 1).padStart(2, '0')
  const date = String(day.getDate()).padStart(2, '0')
  return `${day.getFullYear()}-${month}-${date}`
}

/**
 * Events happening (or still running) today or later, soonest first.
 * A repeating event is listed once, on its next date.
 */
export function upcomingEvents(events: Array<CvbaEvent>, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return events
    .map((event) => {
      if (!event.repeats) return event
      const first = parseDate(event.date)
      const from = first > today ? first : today
      return { ...event, date: nextRepeat(event.repeats, from) }
    })
    .filter((event) => parseDate(event.endDate ?? event.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
}
