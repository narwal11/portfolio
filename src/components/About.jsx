import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="px-6 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="About" />

        <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
          <p className="text-base leading-relaxed text-muted md:text-lg">
            CS student at Stevens Institute of Technology (B.S. Computer Science,
            Minor in Quantitative Finance). I build LLM pipelines and care about
            measuring whether they actually work.
          </p>
        </div>
      </div>
    </section>
  )
}
