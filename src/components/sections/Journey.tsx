import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'
import { experience, journey } from '../../data/site'
import { trackSpotlight } from '../../hooks/spotlight'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_40%_at_15%_50%,rgb(124_156_255/0.05),transparent)]" />
      <div className="mx-auto grid max-w-[1200px] gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index="03"
              label="Journey"
              title="Engineering in Progress."
              intro="Industry experience first, then the educational milestones behind it and where they’re heading."
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SubLabel>Work experience</SubLabel>
          <div className="mb-20 space-y-4">
            {experience.map((x) => (
              <Reveal key={x.company + x.start}>
                <article
                  onPointerMove={trackSpotlight}
                  className="spotlight relative overflow-hidden rounded-2xl border border-line bg-bg-2 p-6 transition-colors duration-500 hover:border-line-strong md:p-7"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(124_156_255/0.6),rgb(167_139_250/0.6),transparent)]" />
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line-strong bg-card text-accent">
                        <Briefcase className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-[1.15rem] leading-snug font-semibold tracking-[-0.02em]">
                          {x.role}
                        </h3>
                        <p className="mt-0.5 text-[14px] text-fg/80">
                          {x.company} <span className="text-faint">· {x.location}</span>
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      {x.start} – {x.end}
                    </span>
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-muted">{x.about}</p>
                  <ul className="mt-5 space-y-2.5">
                    {x.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                        <span className="mt-[9px] size-1 shrink-0 rounded-full bg-accent/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {x.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-line bg-card/50 px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <SubLabel>Education &amp; milestones</SubLabel>
          <ol ref={ref} className="relative">
            {/* rail */}
            <span className="absolute top-2 bottom-2 left-[7px] w-px bg-line" aria-hidden="true" />
            <motion.span
              aria-hidden="true"
              className="absolute top-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-2/0"
              style={{ height: reduce ? '100%' : fill }}
            />

            {journey.map((j, i) => {
              const current = 'current' in j && j.current
              const future = 'future' in j && j.future
              return (
                <Reveal key={j.year} as="li" delay={i * 0.04} className="relative pb-14 pl-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute top-[7px] left-0 grid size-[15px] place-items-center rounded-full border ${
                      future
                        ? 'border-dashed border-line-strong bg-bg'
                        : 'border-accent/50 bg-bg'
                    }`}
                  >
                    <span
                      className={`size-[5px] rounded-full ${
                        future ? 'bg-faint' : current ? 'bg-ok' : 'bg-accent'
                      }`}
                    />
                    {current && (
                      <span className="absolute inset-0 rounded-full border border-ok/60 [animation:pulse-ring_2.2s_ease-out_infinite]" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span
                      className={`font-mono text-[13px] ${future ? 'text-faint' : 'text-accent'}`}
                    >
                      {j.year}
                    </span>
                    {current && (
                      <span className="rounded-full border border-ok/30 bg-ok/10 px-2 py-px font-mono text-[10px] tracking-wider text-ok uppercase">
                        now
                      </span>
                    )}
                    {future && (
                      <span className="rounded-full border border-line px-2 py-px font-mono text-[10px] tracking-wider text-faint uppercase">
                        next
                      </span>
                    )}
                  </div>
                  <h3
                    className={`mt-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold tracking-[-0.025em] ${
                      future ? 'text-fg/70' : ''
                    }`}
                  >
                    {j.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{j.body}</p>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
      <span className="h-px flex-1 bg-line" />
    </p>
  )
}
