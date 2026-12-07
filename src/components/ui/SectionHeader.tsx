import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { SplitWords } from './SplitWords'

type Props = {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'split'
}

export function SectionHeader({ index, label, title, intro, align = 'left' }: Props) {
  return (
    <div
      className={
        align === 'split'
          ? 'grid gap-6 md:grid-cols-12 md:items-end'
          : 'flex max-w-3xl flex-col gap-5'
      }
    >
      <div className={align === 'split' ? 'md:col-span-7' : ''}>
        <Reveal>
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            <span className="text-accent">{index}</span>
            <motion.span
              className="h-px w-8 origin-left bg-line-strong"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
            {label}
          </p>
        </Reveal>
        <h2 className="text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
          <SplitWords delay={0.1}>{title}</SplitWords>
        </h2>
      </div>
      {intro && (
        <Reveal
          delay={0.08}
          className={
            align === 'split'
              ? 'text-[15px] leading-relaxed text-muted md:col-span-5 md:pb-2'
              : 'text-[15px] leading-relaxed text-muted'
          }
        >
          {intro}
        </Reveal>
      )}
    </div>
  )
}
