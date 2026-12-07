import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import type { PointerEvent } from 'react'
import type { Project } from '../../data/projects'
import { trackSpotlight } from '../../hooks/spotlight'
import { GitHubIcon } from '../ui/icons'
import { ProjectPreview } from './ProjectPreview'

type Props = {
  project: Project
  index: number
  onOpen: (p: Project) => void
}

/** One card layout for every project, so the grid reads as an even set. */
export function ProjectCard({ project: p, index, onOpen }: Props) {
  // Gentle 3D tilt toward the cursor, springing back flat on leave.
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const spring = { stiffness: 160, damping: 20, mass: 0.5 }
  const rotateX = useSpring(rx, spring)
  const rotateY = useSpring(ry, spring)

  if (p.status === 'draft') return <DraftCard project={p} index={index} />

  const move = (e: PointerEvent<HTMLElement>) => {
    trackSpotlight(e)
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 5)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.article
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg-2 transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[0_30px_80px_-30px_rgb(124_156_255/0.25)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-[#0b0d13]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(124_156_255/0.10),transparent_65%)]" />
        <div className="absolute inset-0 p-3 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03] md:p-4">
          <ProjectPreview preview={p.preview} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <Meta project={p} index={index} />
        <Badges project={p} />
        <h3 className="mt-4 text-[1.35rem] leading-tight font-semibold tracking-[-0.025em] text-balance">
          {p.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{p.tagline}</p>
        <Stack stack={p.stack} max={5} />
        <Actions project={p} onOpen={onOpen} />
      </div>
    </motion.article>
  )
}

function Meta({ project: p, index }: { project: Project; index: number }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
      <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
      <span className="h-px w-6 bg-line-strong" />
      <span>{p.year}</span>
      <span className="text-line-strong">/</span>
      <span className="min-w-0 truncate tracking-normal normal-case">{p.domain}</span>
    </div>
  )
}

function Badges({ project: p }: { project: Project }) {
  const inProgress = p.status === 'in-progress'
  if (!inProgress && !p.credit) return null
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {inProgress && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-0.5 font-mono text-[10.5px] tracking-wider text-accent-2 uppercase">
          <span className="size-1.5 rounded-full bg-accent-2" />
          In progress
        </span>
      )}
      {p.credit && (
        <span className="inline-flex items-center rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[10.5px] tracking-wider text-muted uppercase">
          {p.credit}
        </span>
      )}
    </div>
  )
}

function Stack({ stack, max }: { stack: string[]; max: number }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
      {stack.slice(0, max).map((t) => (
        <li
          key={t}
          className="rounded-md border border-line bg-card/50 px-2 py-0.5 font-mono text-[11px] text-muted"
        >
          {t}
        </li>
      ))}
      {stack.length > max && (
        <li className="px-1 py-0.5 font-mono text-[11px] text-faint">+{stack.length - max}</li>
      )}
    </ul>
  )
}

function Actions({ project: p, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
      {p.detail && (
        <button
          type="button"
          onClick={() => onOpen(p)}
          className="group/btn inline-flex items-center gap-2 rounded-full bg-fg px-4.5 py-2.5 text-[13px] font-medium text-bg transition-shadow hover:shadow-[0_0_30px_-6px_rgb(124_156_255/0.7)]"
          aria-haspopup="dialog"
        >
          Read case study
          <span className="sr-only">: {p.title}</span>
          <ArrowUpRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      )}
      {p.links.github && (
        <a
          href={p.links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[13px] text-fg transition-colors hover:border-white/25 hover:bg-card"
        >
          <GitHubIcon className="size-3.5" />
          Source
          <span className="sr-only"> code for {p.title}</span>
        </a>
      )}
      {p.links.demo && (
        <a
          href={p.links.demo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-[13px] text-muted transition-colors hover:text-fg"
        >
          Live demo <ArrowUpRight className="size-3.5" />
        </a>
      )}
    </div>
  )
}

function DraftCard({ project: p, index }: { project: Project; index: number }) {
  return (
    <article className="relative flex h-full min-h-[280px] flex-col justify-between rounded-3xl border border-dashed border-line-strong bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(255_255_255/0.015)_14px_15px)] p-8">
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
        <span>
          <span className="text-accent/70">{String(index + 1).padStart(2, '0')}</span> · slot
        </span>
        <span className="rounded-full border border-line px-2 py-0.5 text-[10px]">
          dev only · draft
        </span>
      </div>
      <div>
        <Plus className="mb-4 size-5 text-faint" />
        <h3 className="text-lg font-medium text-muted">{p.title}</h3>
        <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-faint">{p.tagline}</p>
        <code className="mt-4 block font-mono text-[11px] text-faint">src/data/projects.ts</code>
      </div>
    </article>
  )
}
