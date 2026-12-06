import SectionHeading from './SectionHeading'

const experience = [
  {
    title: 'AI Model Evaluator · Handshake AI (Remote)',
    dates: 'Oct 2026 – Present',
    lines: [
      'Evaluate LLM responses against multi-dimension rubrics, write adversarial visual question-answering prompts that expose multimodal model failures, and audit agentic AI assistant action traces for false completions and unapproved actions.',
      '250+ LLM responses evaluated across 100+ tasks; 45+ adversarial VQA tasks authored, each passing a stump check and QC review.',
    ],
  },
  {
    title: 'The Home Depot',
    roles: [
      {
        role: 'Supply Chain Associate',
        org: 'Home Depot Distribution (Perth Amboy, NJ)',
        dates: 'May 2026 – Aug 2026',
        description:
          'Fulfilled 100+ orders per shift using WMS software and Zebra scanners, coordinating with a 20-person team across receiving, picking, and shipping.',
      },
      {
        role: 'Customer Service Associate',
        org: 'The Home Depot (Old Bridge, NJ)',
        dates: 'Mar 2025 – Aug 2025',
        description:
          'Advised 30–40 customers per shift on product selection for home improvement projects and resolved service issues; used the store’s inventory lookup system to check stock and locate items, directing customers to the right aisle or department specialist.',
      },
    ],
  },
  {
    title: 'Assistant Manager · Spin City Laundry',
    dates: 'Mar 2021 – Aug 2025',
    lines: [
      'Supervised a team of 3 (6–7 employees over four years), scheduled shifts, and trained 4 new hires; managed bookkeeping, inventory, pricing, and sales reconciliation.',
    ],
  },
]

function Header({ title, dates, as: Tag = 'h3', className = '' }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <Tag className={className}>{title}</Tag>
      {dates && <p className="shrink-0 text-sm text-muted">{dates}</p>}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Experience" />

        <div className="space-y-4">
          {experience.map((job) => (
            <article
              key={job.title}
              className="rounded-lg border border-border bg-surface p-6 md:p-8"
            >
              <Header
                title={job.title}
                dates={job.dates}
                className="text-base font-bold text-text"
              />

              {job.lines?.map((line) => (
                <p key={line} className="mt-3 leading-relaxed text-muted">
                  {line}
                </p>
              ))}

              {job.roles && (
                <ul className="mt-4 space-y-4 border-l border-border pl-4">
                  {job.roles.map((r) => (
                    <li key={r.role}>
                      <Header
                        as="h4"
                        title={r.org ? `${r.role} · ${r.org}` : r.role}
                        dates={r.dates}
                        className="font-medium text-text"
                      />
                      {r.description && (
                        <p className="mt-2 leading-relaxed text-muted">{r.description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
