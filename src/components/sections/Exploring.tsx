import { exploring } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

export function Exploring() {
  const loop = [...exploring, ...exploring]
  return (
    <section aria-labelledby="exploring-title" className="relative border-y border-line py-20">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
              <span className="text-accent">~</span> currently studying
            </p>
            <h2
              id="exploring-title"
              className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]"
            >
              <SplitWords>Always Exploring.</SplitWords>
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-relaxed text-muted">
            Areas I keep going deeper on, alongside coursework and projects.
          </p>
        </Reveal>
      </div>

      {/* Static, readable list for assistive tech and reduced motion */}
      <ul className="sr-only">
        {exploring.map((x) => (
          <li key={x.label}>{x.label}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="group relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="flex w-max gap-3 [animation:marquee_40s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:flex-wrap motion-reduce:[animation:none]">
          {loop.map((x, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-full border border-line bg-bg-2 py-2.5 pr-5 pl-3 transition-colors hover:border-line-strong"
            >
              <span className="rounded-full bg-card px-2 py-0.5 font-mono text-[10.5px] text-accent-2">
                {x.mono}
              </span>
              <span className="text-[14px] whitespace-nowrap text-fg/85">{x.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
