import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

type Line =
  | { t: 'cmd'; text: string }
  | { t: 'out'; k?: string; v: string; tone?: 'ok' | 'accent' | 'muted' }
  | { t: 'gap' }

const script: Line[] = [
  { t: 'cmd', text: 'whoami' },
  { t: 'out', v: 'anirudh.sk · cse undergrad @ vit chennai' },
  { t: 'out', k: 'last role', v: 'ai/ml intern @ neurealm' },
  { t: 'gap' },
  { t: 'cmd', text: 'cat focus.yml' },
  { t: 'out', k: 'software', v: 'apps · apis · backend services' },
  { t: 'out', k: 'ai_ml', v: 'applied ml · computer vision' },
  { t: 'out', k: 'cloud', v: 'containers · k8s · dist-sys' },
  { t: 'gap' },
  { t: 'cmd', text: 'status --availability' },
  { t: 'out', v: '● open to internship opportunities', tone: 'ok' },
  { t: 'out', k: 'graduating', v: 'may 2027', tone: 'muted' },
]

const services = [
  { name: 'ai-ml', state: 'active' },
  { name: 'cloud-infra', state: 'active' },
  { name: 'dist-systems', state: 'exploring' },
]

/** Prints the script line by line, typing out each command. */
function useTypedScript(reduce: boolean | null) {
  const [line, setLine] = useState(reduce ? script.length : 0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (reduce || line >= script.length) return
    const cur = script[line]
    if (cur.t === 'cmd' && chars < cur.text.length) {
      const id = setTimeout(() => setChars((c) => c + 1), 38 + Math.random() * 40)
      return () => clearTimeout(id)
    }
    const pause = cur.t === 'cmd' ? 260 : cur.t === 'gap' ? 120 : 90
    const id = setTimeout(() => {
      setLine((l) => l + 1)
      setChars(0)
    }, line === 0 && chars === 0 ? 900 : pause)
    return () => clearTimeout(id)
  }, [line, chars, reduce])

  return { line, chars }
}

export function HeroConsole() {
  const reduce = useReducedMotion()
  const { line, chars } = useTypedScript(reduce)
  const done = line >= script.length

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1200 }}
      className="relative"
    >
      {/* glow underneath the panel */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgb(124_156_255/0.16),transparent)] blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-line-strong bg-[#0c0e14]/90 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.05)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 font-mono text-[11px] text-faint">~/anirudh · zsh</span>
          <span className="ml-auto font-mono text-[10px] tracking-wider text-faint uppercase">
            asia-south1
          </span>
        </div>

        <div
          className="min-h-[300px] px-5 py-4 font-mono text-[12.5px] leading-[1.75]"
          aria-label="Terminal summary: Anirudh, CSE undergraduate at VIT Chennai, focused on software, AI/ML and cloud; open to internship opportunities; graduating May 2027."
          role="img"
        >
          {script.slice(0, Math.min(line + 1, script.length)).map((l, i) => {
            if (l.t === 'gap') return <div key={i} className="h-2" />
            if (l.t === 'cmd') {
              const text = i === line && !done ? l.text.slice(0, chars) : l.text
              return (
                <div key={i} className="flex gap-2">
                  <span className="text-accent">❯</span>
                  <span className="text-fg">{text}</span>
                  {i === line && !done && <Caret />}
                </div>
              )
            }
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex gap-3 pl-4"
              >
                {l.k && <span className="w-[78px] shrink-0 text-accent-2/80">{l.k}:</span>}
                <span
                  className={
                    l.tone === 'ok'
                      ? 'text-ok'
                      : l.tone === 'muted'
                        ? 'text-faint'
                        : 'text-muted'
                  }
                >
                  {l.v}
                </span>
              </motion.div>
            )
          })}
          {done && (
            <div className="flex gap-2">
              <span className="text-accent">❯</span>
              <Caret />
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 border-t border-line">
          {services.map((s, i) => (
            <div
              key={s.name}
              className={`flex flex-col gap-1 px-4 py-3 ${i < 2 ? 'border-r border-line' : ''}`}
            >
              <span className="font-mono text-[10px] tracking-wider text-faint uppercase">
                {s.name}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <span
                  className={`size-1.5 rounded-full ${
                    s.state === 'active' ? 'bg-ok' : 'bg-accent-2'
                  }`}
                />
                {s.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="mt-[5px] inline-block h-[14px] w-[7px] bg-fg/80 [animation:caret_1s_steps(1)_infinite]"
    />
  )
}
