import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { isPlaceholder, site } from '../../data/site'
import { GitHubIcon, LinkedInIcon } from '../ui/icons'
import { Reveal } from '../ui/Reveal'
import { SplitWords } from '../ui/SplitWords'

export function Contact() {
  const email = isPlaceholder(site.links.email) ? null : site.links.email
  const linkedin = isPlaceholder(site.links.linkedin) ? null : site.links.linkedin

  const links = [
    {
      label: 'Email',
      value: email ?? 'Add your email in src/data/site.ts',
      href: email ? `mailto:${email}` : undefined,
      icon: <Mail className="size-4" />,
    },
    {
      label: 'LinkedIn',
      value: linkedin
        ? linkedin.replace(/^https?:\/\/(www\.)?/, '')
        : 'Add your LinkedIn URL in src/data/site.ts',
      href: linkedin ?? undefined,
      icon: <LinkedInIcon className="size-4" />,
    },
    {
      label: 'GitHub',
      value: site.links.github.replace(/^https?:\/\//, ''),
      href: site.links.github,
      icon: <GitHubIcon className="size-4" />,
    },
    {
      label: 'Resume',
      value: 'Download PDF',
      href: site.links.resume,
      download: true,
      icon: <Download className="size-4" />,
    },
  ]

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute bottom-[-30%] left-1/2 -z-10 h-[70vh] w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(124_156_255/0.11),transparent_60%)]" />

      <div className="mx-auto grid max-w-[1200px] gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            <span className="text-accent">05</span>
            <span className="h-px w-8 bg-line-strong" />
            Contact
          </p>
          <h2 className="text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            <SplitWords delay={0.1}>
              Have an interesting <span className="text-gradient">problem to solve?</span>
            </SplitWords>
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-muted">
            I’m always interested in connecting with engineers, recruiters, founders, and people
            building meaningful technology.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <ul className="divide-y divide-line border-y border-line">
            {links.map((l) => {
              const body = (
                <>
                  <span className="grid size-10 place-items-center rounded-lg border border-line bg-bg-2 text-muted transition-colors group-hover:border-line-strong group-hover:text-fg">
                    {l.icon}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-faint uppercase">
                      {l.label}
                    </span>
                    <span
                      className={`truncate text-[15px] ${l.href ? 'text-fg' : 'text-faint italic'}`}
                    >
                      {l.value}
                    </span>
                  </span>
                  {l.href && (
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                  )}
                </>
              )
              return (
                <li key={l.label}>
                  {l.href ? (
                    <a
                      href={l.href}
                      {...(l.download
                        ? { download: true }
                        : l.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      className="group flex items-center gap-4 py-5"
                    >
                      {body}
                    </a>
                  ) : (
                    <div
                      className="flex items-center gap-4 py-5"
                      title="Placeholder: not configured yet"
                    >
                      {body}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
