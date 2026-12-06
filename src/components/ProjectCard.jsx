const secondaryLink =
  'inline-flex items-center justify-center rounded border border-border bg-surface px-5 py-2.5 text-sm text-text hover:border-sea hover:text-sea'
const primaryLink =
  'inline-flex items-center justify-center rounded bg-honey px-5 py-2.5 text-sm font-medium text-bg hover:bg-[#d4822f]'

export default function ProjectCard({ project }) {
  const {
    title,
    badge,
    summary,
    detail,
    metrics = [],
    tech,
    image,
    imageAlt,
    imageFit = 'object-cover object-top',
    liveUrl,
    codeUrl,
  } = project

  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 md:p-6">
      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-5 block h-52 overflow-hidden rounded border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-honey"
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className={`h-full w-full ${imageFit}`}
        />
      </a>

      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-lg font-bold text-text md:text-xl">{title}</h3>
        {badge && (
          <span className="rounded-full border border-honey px-2.5 py-0.5 text-xs font-medium text-honey">
            {badge}
          </span>
        )}
      </div>

      <p className="mb-3 text-text">{summary}</p>
      {detail && <p className="mb-3 leading-relaxed text-muted">{detail}</p>}

      {metrics.length > 0 && (
        <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-honey">
          {metrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>
      )}

      <p className="mb-5 text-sm text-muted">{tech.join(', ')}</p>

      <div className="mt-auto flex flex-col gap-3 sm:flex-row">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={primaryLink}>
            Live demo
          </a>
        )}
        {codeUrl && (
          <a href={codeUrl} target="_blank" rel="noopener noreferrer" className={secondaryLink}>
            Code
          </a>
        )}
      </div>
    </article>
  )
}
