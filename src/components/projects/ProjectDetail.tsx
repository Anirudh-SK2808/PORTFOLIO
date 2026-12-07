import { motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../../data/projects'
import { GitHubIcon } from '../ui/icons'
import { ProjectPreview } from './ProjectPreview'

type Props = { project: Project; onClose: () => void }

export function ProjectDetail({ project: p, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const d = p.detail
  const figure = d?.figure ?? p.preview

  // Esc to close, keep Tab inside the dialog, lock page scroll, restore focus on close
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const f = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        type="button"
        aria-label="Close case study"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full max-w-[920px] overflow-y-auto border-l border-line-strong bg-bg shadow-[-40px_0_120px_-20px_rgb(0_0_0/0.8)]"
      >
        {/* header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/80 px-6 py-4 backdrop-blur-xl md:px-12">
          <span className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">
            Case study · {p.year}
          </span>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:bg-card hover:text-fg"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-6 pt-12 pb-24 md:px-12">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-1 font-mono text-[12px] text-accent">{p.domain}</p>
            {p.status === 'in-progress' && (
              <span className="rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-0.5 font-mono text-[10.5px] tracking-wider text-accent-2 uppercase">
                In progress
              </span>
            )}
            {p.credit && (
              <span className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[10.5px] tracking-wider text-muted uppercase">
                {p.credit}
              </span>
            )}
          </div>
          <h2
            id="project-detail-title"
            className="mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance"
          >
            {p.title}
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{p.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.links.github && (
              <a
                href={p.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-bg"
              >
                <GitHubIcon className="size-3.5" /> View source
              </a>
            )}
            {p.links.demo ? (
              <a
                href={p.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[13px]"
              >
                Live demo <ArrowUpRight className="size-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-line px-4 py-2 font-mono text-[12px] text-faint">
                No public demo
              </span>
            )}
          </div>

          {figure.kind !== 'none' && (
            <figure className="mt-12 overflow-hidden rounded-2xl border border-line bg-[#0b0d13] p-4 md:p-8">
              <ProjectPreview preview={figure} />
              <figcaption className="mt-4 font-mono text-[11px] text-faint">{figure.alt}</figcaption>
            </figure>
          )}

          {d && (
            <div className="mt-16 space-y-16">
              <Block label="Overview">
                <p className="text-[16px] leading-[1.8] text-fg/90">{d.overview}</p>
              </Block>

              <Block label="Problem">
                <p className="text-[16px] leading-[1.8] text-muted">{d.problem}</p>
              </Block>

              <Block label="Solution & implementation">
                <ol className="space-y-4">
                  {d.solution.map((s, i) => (
                    <li key={i} className="grid grid-cols-[32px_1fr] gap-2">
                      <span className="pt-0.5 font-mono text-[12px] text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] leading-[1.75] text-muted">{s}</span>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block label="Architecture">
                <p className="mb-6 text-[15px] leading-[1.75] text-muted">
                  {d.architecture.summary}
                </p>
                <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
                  {d.architecture.points.map((pt) => (
                    <div key={pt.label} className="grid gap-2 bg-bg-2 p-5 md:grid-cols-[170px_1fr] md:gap-6">
                      <dt className="font-mono text-[12.5px] text-fg">{pt.label}</dt>
                      <dd className="text-[14px] leading-relaxed text-muted">{pt.body}</dd>
                    </div>
                  ))}
                </dl>
              </Block>

              <Block label="Key highlights">
                <ul className="grid gap-3 md:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-xl border border-line bg-bg-2 p-5 text-[14px] leading-relaxed text-muted"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block label="Engineering decisions">
                <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
                  {d.decisions.map((x) => (
                    <div key={x.title} className="bg-bg-2 p-6">
                      <h4 className="text-[15px] font-medium text-fg">{x.title}</h4>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.body}</p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block label="Technology stack">
                <ul className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[12px] text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>

              {d.gallery && d.gallery.length > 0 && (
                <Block label="Screens">
                  <div className="grid gap-4 md:grid-cols-2">
                    {d.gallery.map((g) => (
                      <figure key={g.src} className="overflow-hidden rounded-xl border border-line">
                        <img src={g.src} alt={g.alt} loading="lazy" className="w-full" />
                        {g.caption && (
                          <figcaption className="border-t border-line px-4 py-3 text-[12px] text-faint">
                            {g.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </Block>
              )}

              {d.next && d.next.length > 0 && (
                <Block label="Notes & next steps">
                  <ul className="space-y-3">
                    {d.next.map((n) => (
                      <li key={n} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                        <span className="font-mono text-faint">→</span>
                        {n}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 md:grid-cols-[170px_1fr] md:gap-10">
      <h3 className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase md:pt-1.5">
        {label}
      </h3>
      <div>{children}</div>
    </section>
  )
}
