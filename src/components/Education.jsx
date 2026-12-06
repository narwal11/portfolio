import SectionHeading from './SectionHeading'

const education = [
  {
    institution: 'Stevens Institute of Technology',
    detail: 'B.S. Computer Science, Minor in Quantitative Finance, Expected 2029',
  },
  {
    institution: 'Monroe Township High School',
    detail: '2021–2025',
  },
]

const courses = [
  'Claude 101 — Anthropic (Jun 2026)',
  'AI Fluency: Framework & Foundations — Anthropic (Jun 2026)',
  'Fundamentals of Machine Learning and Artificial Intelligence — AWS Skill Builder (Jul 2026)',
]

export default function Education() {
  return (
    <section id="education" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Education & Courses" />

        <div className="space-y-4">
          {education.map((item) => (
            <article
              key={item.institution}
              className="rounded-lg border border-border bg-surface p-6 md:p-8"
            >
              <h3 className="mb-1 text-base font-bold text-text">{item.institution}</h3>
              <p className="text-muted">{item.detail}</p>
            </article>
          ))}

          <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
            <h3 className="mb-3 text-base font-bold text-text">Courses</h3>
            <ul className="space-y-2 text-muted">
              {courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
