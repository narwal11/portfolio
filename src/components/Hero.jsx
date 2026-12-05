export default function Hero() {
  return (
    <section id="hero" className="px-6 pt-28 pb-10 md:px-8 md:pt-32 md:pb-14">
      <div className="mx-auto flex w-full max-w-4xl flex-col-reverse items-center gap-8 md:flex-row md:justify-between md:gap-12">
        <div className="w-full text-center md:text-left">
          <h1 className="mb-4 text-4xl font-bold text-text md:text-5xl">
            Arav Narwal
          </h1>

          <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted md:mx-0 md:text-xl">
            CS @ Stevens · Building and evaluating LLM systems
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded bg-honey px-5 py-2.5 text-sm font-medium text-bg hover:bg-[#d4822f]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded border border-border bg-surface px-5 py-2.5 text-sm text-text hover:border-sea hover:text-sea"
            >
              Connect
            </a>
          </div>
        </div>

        <img
          src="/headshot.jpg"
          alt="Headshot of Arav Narwal"
          width={220}
          height={220}
          className="h-[180px] w-[180px] shrink-0 rounded-full object-cover md:h-[220px] md:w-[220px]"
        />
      </div>
    </section>
  )
}
