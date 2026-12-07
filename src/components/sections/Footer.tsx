import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[12px] tracking-[0.14em]">{site.wordmark}</span>
          <span className="text-[13px] text-faint">
            {site.headline.split(' | ').join(' · ')}
          </span>
        </div>
        <div className="flex items-center gap-6 font-mono text-[11.5px] text-faint">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="hidden sm:inline">{site.location}</span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
          >
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
