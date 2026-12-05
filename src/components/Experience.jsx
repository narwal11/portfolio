import SectionHeading from './SectionHeading'

const experience = [
  {
    role: 'AI Model Evaluator',
    org: 'Handshake AI',
    location: 'Remote',
    dates: 'Oct 2026 – Present',
    description:
      'Evaluate LLM responses against multi-dimension rubrics, write adversarial visual question-answering prompts that expose multimodal model failures, and audit agentic AI assistant action traces for false completions and unapproved actions.',
  },
  {
    role: 'Supply Chain Associate',
    org: 'Home Depot Distribution',
    dates: '2026',
  },
  {
    role: 'Assistant Manager',
    org: 'Spin City Laundry',
    dates: 'Mar 2021 – Aug 2025',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Experience" />

        <div className="space-y-4">
          {experience.map((job) => (
            <article
              key={job.org}
              className="rounded-lg border border-border bg-surface p-6 md:p-8"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-base font-bold text-text">
                  {job.role} · {job.org}
                  {job.location ? ` (${job.location})` : ''}
                </h3>
                <p className="shrink-0 text-sm text-muted">{job.dates}</p>
              </div>
              {job.description && (
                <p className="mt-3 leading-relaxed text-muted">{job.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
