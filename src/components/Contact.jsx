import SectionHeading from './SectionHeading'

const links = [
  {
    label: 'Email',
    value: 'narwalarav@gmail.com',
    href: 'mailto:narwalarav@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/narwal11',
    href: 'https://github.com/narwal11',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/aravnarwal',
    href: 'https://linkedin.com/in/aravnarwal',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Contact" />

        <p className="mb-6 text-base text-muted md:text-lg">
          Open to opportunities, collaborations, and conversations.
        </p>

        <ul className="space-y-4">
          {links.map((link) => {
            const external = !link.href.startsWith('mailto')
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group block rounded-lg border border-border bg-surface p-6 md:p-8"
                >
                  <span className="mb-1 block text-sm text-muted">{link.label}</span>
                  <span className="text-text group-hover:text-sea">{link.value}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
