import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const projects = [
  {
    title: 'SEC Filing Analysis Pipeline',
    badge: 'In progress',
    summary:
      'Pipeline that ingests SEC filings into PostgreSQL, with LLM guidance extraction, evaluation, and an event-study backtest in progress.',
    metrics: [
      'Ingests 1,200+ SEC filings for 25 large caps from EDGAR, split into 2,900+ sections',
      'Every expected section captured in 100% of earnings 8-Ks and 88–92% of 10-Ks/10-Qs',
      'Hand-verified section boundaries: 47/47 correct on a fresh sample after bug fixes (95% CI 92.4–100%)',
    ],
    tech: ['Python', 'PostgreSQL', 'BeautifulSoup', 'pytest', 'SEC EDGAR'],
    image: '/filing-signals.png',
    imageAlt:
      'Table from the project README showing hand-checked accuracy of the SEC filing section parser, broken out by 10-K, 10-Q and 8-K. Round 2 scored 91.5% (43 of 47 sections); round 3, on 20 new filings after fixes, scored 100% (47 of 47) with a 95% Wilson interval of 92.4% to 100%.',
    imageFit: 'object-contain',
    codeUrl: 'https://github.com/narwal11/filing-signals',
  },
  {
    title: 'RAG Course Assistant with Sandboxed Code Execution',
    summary:
      'I built the entire working prototype of our 6-person team’s design: retrieval, citation verification, the sandboxed code tool, and the evaluation harness. It answers only from course materials and cites the exact lecture and page.',
    metrics: [
      '88% retrieval recall@5 on a 20-question pilot',
      'LLM-run Python in a locked-down Docker sandbox: 0 escapes across a 15-attack test suite',
      'Blind dual grading (human + LLM) evaluation harness',
    ],
    tech: [
      'Python',
      'Claude API (tool use)',
      'ChromaDB',
      'sentence-transformers',
      'FastAPI',
      'Docker',
    ],
    image: '/rag-assistant.png',
    imageAlt:
      'Screenshot of the course assistant chat. A student asks it to run a numpy example from the Python slides; the assistant runs the code in its sandboxed run_python tool, reports a.shape (3, 5), a.ndim 2 and a.size 15, and cites Lecture 1, page 30.',
    imageFit: 'object-cover object-top',
    codeUrl: 'https://github.com/narwal11/prv201-course-assistant',
  },
  {
    title: 'Kanban Task Board',
    summary:
      'Full-stack task board with drag-and-drop, custom color-coded categories, and a public read-only mode.',
    detail:
      'Editing is locked behind Supabase Auth and enforced with Postgres row-level security, so visitors can view the board but can’t change it.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL (Supabase)', 'Socket.io'],
    image: '/kanban-screenshot.png',
    imageAlt:
      'Screenshot of the Kanban Task Board app showing columns of color-coded task cards',
    imageFit: 'object-cover object-top',
    liveUrl: 'https://simplekanbanboard.vercel.app/',
    codeUrl: 'https://github.com/narwal11/kanban-app',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Projects" />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
