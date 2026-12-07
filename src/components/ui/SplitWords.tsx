import { motion, useReducedMotion } from 'motion/react'
import { Children, isValidElement, type ReactElement, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Seconds before the first word starts */
  delay?: number
  /** Seconds between words */
  stagger?: number
  /** Animate on mount (hero) instead of when scrolled into view */
  onMount?: boolean
}

type Word = { text: string; className?: string } | { br: true }

/** Flatten strings, <span className> wrappers and <br/> into a list of words. */
function toWords(node: ReactNode, className?: string): Word[] {
  const out: Word[] = []
  Children.forEach(node, (child) => {
    if (child == null || child === false) return
    if (typeof child === 'string' || typeof child === 'number') {
      String(child)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => out.push({ text: w, className }))
    } else if (isValidElement(child)) {
      const el = child as ReactElement<{ className?: string; children?: ReactNode }>
      if (el.type === 'br') out.push({ br: true })
      else out.push(...toWords(el.props.children, el.props.className ?? className))
    }
  })
  return out
}

/**
 * Reveals a heading word by word: each word slides up from behind a mask.
 * Accepts plain text plus simple styled <span>s and <br/>.
 */
export function SplitWords({ children, delay = 0, stagger = 0.045, onMount = false }: Props) {
  const reduce = useReducedMotion()
  const words = toWords(children)
  let i = 0

  if (reduce) return <>{children}</>

  return (
    <>
      {words.map((w, k) => {
        if ('br' in w) return <br key={k} />
        const d = delay + i++ * stagger
        const anim = { y: '0%', opacity: 1, rotate: 0 }
        return (
          <span key={k}>
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className={`inline-block will-change-transform ${w.className ?? ''}`}
                initial={{ y: '105%', opacity: 0, rotate: 3 }}
                {...(onMount
                  ? { animate: anim }
                  : { whileInView: anim, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
                transition={{ duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] }}
              >
                {w.text}
              </motion.span>
            </span>{' '}
          </span>
        )
      })}
    </>
  )
}
