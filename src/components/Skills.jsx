import SectionHeading from './SectionHeading'

const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'C++', 'C', 'JavaScript', 'SQL', 'R'],
  },
  {
    title: 'AI/ML',
    items: ['Claude API (tool use)', 'RAG', 'ChromaDB', 'sentence-transformers'],
  },
  {
    title: 'Tools',
    items: [
      'Docker',
      'FastAPI',
      'pytest',
      'Git',
      'Linux',
      'Node.js',
      'Express',
      'React',
      'PostgreSQL',
      'Socket.io',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Skills" />

        <div className="space-y-4">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-lg border border-border bg-surface p-6 md:p-8"
            >
              <h3 className="mb-3 text-base font-bold text-text">{group.title}</h3>
              <p className="text-muted">{group.items.join(', ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
