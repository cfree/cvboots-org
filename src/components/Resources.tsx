import { ScrollReveal } from '@/components/ScrollReveal'

type Resource = {
  category: string
  /** Shown after the category, for physical shops */
  city?: string
  name: string
  description: string
  address?: string
  link: { label: string; url: string }
}

export const RESOURCES: Array<Resource> = [
  {
    category: 'Education',
    name: 'Anyone Can Shine',
    description:
      'A whole website of free bootblacking knowledge for every skill level: history, kits, techniques, and how to care for every kind of leather.',
    link: { label: 'Explore the site', url: 'https://anyonecanshine.com' },
  },
  {
    category: 'App',
    name: 'Boot Q',
    description:
      'A free waitlist for bootblacks, built by bootblacks. Guests scan a QR code, get in line, and follow their spot until the chair is ready.',
    link: { label: 'Learn about Boot Q', url: 'https://bootq.app/about' },
  },
  {
    category: 'Supplies',
    city: 'Palm Springs',
    name: 'Rough Trade Gear',
    description:
      'Leather, gear, and light bootblack supplies in the heart of Palm Springs. Stop in and say hi.',
    address: '321 E Arenas Rd, Palm Springs, CA',
    link: { label: 'Visit shop', url: 'https://roughtradegear.com' },
  },
  {
    category: 'Supplies',
    city: 'Los Angeles',
    name: 'Saderma Leather',
    description:
      'West Coast leather and shoe-findings supplier stocking polishes, dyes, laces, and pro-grade bootblack supplies in Los Angeles.',
    address: '1000 N Western Ave, Los Angeles, CA 90029',
    link: { label: 'Visit shop', url: 'https://saderma.net' },
  },
]

export function Resources({
  resources = RESOURCES,
}: {
  resources?: Array<Resource>
}) {
  return (
    <section id="resources" className="mx-auto max-w-5xl px-4 py-16 md:py-24">
      <ScrollReveal>
        <div className="text-center">
          <h2 className="font-display text-accent text-4xl leading-[0.95] md:text-6xl">
            Resources.
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Guides, tools, and supplies.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {resources.map((resource) => (
            <li key={resource.link.url} className="border-border border-t pt-6">
              <ResourceItem resource={resource} />
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  )
}

function ResourceItem({ resource }: { resource: Resource }) {
  const { category, city, name, description, address, link } = resource

  return (
    <article className="flex h-full flex-col">
      <p className="text-sm font-semibold uppercase">
        {category}
        {city && <span className="text-muted-foreground"> · {city}</span>}
      </p>
      <h3 className="mt-3 text-xl font-semibold uppercase">{name}</h3>
      <p className="text-muted-foreground mt-2">{description}</p>
      {address && (
        <p className="text-muted-foreground mt-2 text-sm">{address}</p>
      )}
      {/* mt-auto lines the links up across a row, whatever the text length. */}
      <div className="mt-auto pt-3">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label}: ${name}`}
          className="text-accent focus-visible:ring-ring/50 inline-block rounded-lg text-sm font-semibold outline-none hover:underline focus-visible:ring-[3px]"
        >
          {link.label} →
        </a>
      </div>
    </article>
  )
}
