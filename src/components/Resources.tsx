import { ArrowUpRight } from 'lucide-react'

import { ScrollReveal } from '@/components/ScrollReveal'

type Resource = {
  name: string
  url: string
  description: string
  detail?: string
}

export const RESOURCES: Array<Resource> = [
  {
    name: 'Anyone Can Shine',
    url: 'https://anyonecanshine.com',
    description:
      'A free guide to bootblacking for every skill level: history, kits, techniques, and how to care for every kind of leather.',
  },
  {
    name: 'Rough Trade Gear',
    url: 'https://www.roughtradegear.com',
    description:
      'Leather, gear, and bootblack supplies in the heart of Palm Springs, and home of our Boots & Bullshit nights. Stop in and say hi.',
    detail: '321 E Arenas Rd, Palm Springs, CA',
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
            New to the craft? Start here.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {resources.map((resource) => (
            <li key={resource.url}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-secondary focus-visible:ring-ring/50 flex h-full flex-col rounded-lg p-6 outline-none focus-visible:ring-[3px]"
              >
                <h3 className="group-hover:text-accent flex items-center gap-2 text-xl font-semibold uppercase transition-colors">
                  {resource.name}
                  <ArrowUpRight aria-hidden className="size-5 shrink-0" />
                </h3>
                <p className="text-muted-foreground mt-2">
                  {resource.description}
                </p>
                {resource.detail && (
                  <p className="mt-3 text-sm font-semibold">
                    {resource.detail}
                  </p>
                )}
              </a>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  )
}
