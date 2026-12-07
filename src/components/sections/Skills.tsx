import { motion } from 'motion/react'
import { skillGroups } from '../../data/skills'
import { trackSpotlight } from '../../hooks/spotlight'
import { BrandIcon } from '../ui/icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

/** Bento layout: wider tiles for larger groups so the grid reads unevenly, like an index. */
const layout: Record<string, string> = {
  languages: 'md:col-span-3 lg:col-span-4',
  frontend: 'md:col-span-3 lg:col-span-4',
  backend: 'md:col-span-3 lg:col-span-4',
  ml: 'md:col-span-3 lg:col-span-6',
  cloud: 'md:col-span-6 lg:col-span-6',
  data: 'md:col-span-3 lg:col-span-5',
  tools: 'md:col-span-3 lg:col-span-7',
}

export function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeader
          index="04"
          label="Toolkit"
          align="split"
          title={
            <>
              The stack I reach for <span className="text-fg/50">when building.</span>
            </>
          }
          intro="Grouped by where it sits in a system. No percentages or skill bars: the projects show what I can do with each tool."
        />

        <div className="mt-16 grid gap-3 md:grid-cols-6 lg:grid-cols-12">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={(gi % 3) * 0.06} className={layout[g.id] ?? 'lg:col-span-4'}>
              <div
                onPointerMove={trackSpotlight}
                className="spotlight h-full rounded-2xl border border-line bg-bg-2 p-6 transition-colors duration-500 hover:border-line-strong"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[15px] font-medium tracking-[-0.01em]">{g.title}</h3>
                  <span className="font-mono text-[10.5px] text-faint">
                    {g.caption}/{String(g.skills.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map((s, si) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                      transition={{ duration: 0.5, delay: 0.15 + si * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -2 }}
                      className="group inline-flex items-center gap-2 rounded-lg border border-line bg-card/60 py-1.5 pr-3 pl-2 text-[13px] text-muted transition-[border-color,background-color,color] duration-300 hover:border-line-strong hover:bg-card hover:text-fg"
                    >
                      <BrandIcon icon={s.icon} className="size-[15px]" />
                      {s.name}
                    </motion.li>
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
