import { GraduationCap, MapPin } from 'lucide-react'
import { interests, site } from '../../data/site'
import { trackSpotlight } from '../../hooks/spotlight'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function About() {
  const e = site.education
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeader index="01" label="About" title="A little about how I build." />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* editorial copy */}
          <div className="space-y-6 text-[17px] leading-[1.75] text-muted lg:col-span-7">
            <Reveal>
              <p className="text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.5] font-medium tracking-[-0.015em] text-fg">
                I’m a Computer Science Engineering student at VIT Chennai with a strong interest
                in designing and developing intelligent software systems.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p>
                My interests span full-stack development, applied machine learning, cloud-native
                architecture, and scalable infrastructure.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p>
                I enjoy exploring how different engineering disciplines come together, from
                developing ML pipelines and optimizing cloud workloads to designing distributed
                applications.
              </p>
            </Reveal>
          </div>

          {/* education */}
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-2">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="font-mono text-[10.5px] tracking-[0.18em] text-faint uppercase">
                  Education
                </span>
                <GraduationCap className="size-4 text-faint" />
              </div>
              <dl className="divide-y divide-line">
                <Row k="Degree" v={e.degree} />
                <Row k="Institution" v={e.institution} />
                <Row
                  k="Timeline"
                  v={
                    <span className="flex items-center gap-2 font-mono text-[13px]">
                      {e.start}
                      <span className="h-px w-6 bg-line-strong" />
                      {e.end}
                    </span>
                  }
                />
                <Row
                  k="Location"
                  v={
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-faint" />
                      {e.location}
                    </span>
                  }
                />
              </dl>
              <div className="h-1 w-full bg-[linear-gradient(90deg,transparent,rgb(124_156_255/0.5),rgb(167_139_250/0.5),transparent)] opacity-40" />
            </div>
          </Reveal>
        </div>

        {/* interest columns: a ruled, editorial strip rather than three floating cards */}
        <div className="mt-24 grid border-t border-line md:grid-cols-3">
          {interests.map((it, i) => (
            <Reveal key={it.n} delay={i * 0.08} as="article">
              <div
                onPointerMove={trackSpotlight}
                className={`spotlight group h-full px-1 pt-8 pb-10 md:px-8 ${
                  i > 0 ? 'border-t border-line md:border-t-0 md:border-l' : ''
                } ${i === 0 ? 'md:pl-0' : ''}`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[12px] text-accent">{it.n}</span>
                  <span className="h-px w-10 bg-line-strong transition-all duration-500 group-hover:w-16 group-hover:bg-accent/60" />
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-[-0.02em]">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{it.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {it.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-faint"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[92px_1fr] gap-4 px-5 py-4">
      <dt className="pt-0.5 font-mono text-[11px] tracking-wider text-faint uppercase">{k}</dt>
      <dd className="text-[14px] leading-snug text-fg">{v}</dd>
    </div>
  )
}
