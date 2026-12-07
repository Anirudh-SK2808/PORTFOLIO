import { AnimatePresence } from 'motion/react'
import { useCallback, useState } from 'react'
import { visibleProjects, type Project } from '../../data/projects'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectDetail } from '../projects/ProjectDetail'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="projects" className="relative py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.1),transparent)]" />
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeader
          index="02"
          label="Selected work"
          align="split"
          title={
            <>
              Systems I’ve designed <span className="text-fg/50">and built.</span>
            </>
          }
          intro={<>{String(visibleProjects.filter((p) => p.status !== 'draft').length).padStart(2, '0')} projects, each written up from its source code: what it does, how it’s put together, and the trade-offs behind it.</>}
        />

        <div className="mt-16 grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className="h-full">
              <ProjectCard project={p} index={i} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <ProjectDetail key={open.slug} project={open} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
