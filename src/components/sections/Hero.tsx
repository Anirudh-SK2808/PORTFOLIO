import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { site } from '../../data/site'
import { Magnetic } from '../ui/Magnetic'
import { SplitWords } from '../ui/SplitWords'
import { HeroConsole } from './HeroConsole'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 1, delay, ease },
  })

  // Parallax as the hero scrolls away: copy drifts down and fades, console drifts up.
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 })
  const copyY = useTransform(smooth, [0, 1], [0, reduce ? 0 : 90])
  const copyOpacity = useTransform(smooth, [0, 0.75], [1, reduce ? 1 : 0])
  const consoleY = useTransform(smooth, [0, 1], [0, reduce ? 0 : -70])

  // Soft light that follows the cursor across the hero.
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const gx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 })
  const gy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 })
  const glow = useMotionTemplate`radial-gradient(520px circle at ${gx}px ${gy}px, rgb(124 156 255 / 0.10), transparent 70%)`
  const track = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={track}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20"
    >
      <HeroBackdrop />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: glow }}
      />

      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <motion.div className="lg:col-span-7" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p
            {...rise(0.05)}
            className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-muted uppercase"
          >
            <span className="h-px w-6 bg-accent/60" />
            Computer Science Engineer · 2027
          </motion.p>

          <h1 className="text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
            <SplitWords onMount delay={0.15} stagger={0.07}>
              Software that <span className="text-gradient">learns.</span>
              <br />
              <span className="text-fg/55">Systems that</span>{' '}
              <span className="text-gradient">scale.</span>
            </SplitWords>
          </h1>

          <motion.p
            {...rise(0.28)}
            className="mt-8 max-w-[34rem] text-[17px] leading-relaxed text-muted"
          >
            I build software at the intersection of AI, cloud infrastructure, and distributed
            systems, turning complex problems into practical solutions.
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-[background-color,box-shadow] hover:bg-white hover:shadow-[0_0_40px_-6px_rgb(124_156_255/0.7)]"
              >
                Explore My Work
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href={site.links.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card/60 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-white/25 hover:bg-card"
              >
                <Download className="size-4" />
                Download Resume
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              Let’s Connect
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            {...rise(0.52)}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6"
          >
            <span className="inline-flex items-center gap-2.5 text-[13px] text-fg">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-ok [animation:pulse-ring_2s_ease-out_infinite]" />
                <span className="relative size-2 rounded-full bg-ok" />
              </span>
              {site.availability}
            </span>
            <span className="font-mono text-[12px] text-faint">{site.location}</span>
            <span className="font-mono text-[12px] text-faint">{site.education.short}</span>
          </motion.div>
        </motion.div>

        <motion.div className="lg:col-span-5" style={{ y: consoleY }}>
          <HeroConsole />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-faint uppercase md:flex"
      >
        scroll
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-4 w-px bg-accent"
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}

/** Grid, lighting, and a quiet node graph with packets moving between services. */
function HeroBackdrop() {
  const nodes = [
    [120, 140],
    [340, 90],
    [560, 180],
    [780, 110],
    [980, 220],
    [220, 340],
    [470, 380],
    [700, 330],
    [900, 420],
    [140, 520],
    [600, 540],
    [1060, 520],
  ] as const
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 2], [6, 7], [7, 3],
    [7, 8], [8, 4], [5, 9], [9, 10], [10, 6], [10, 8], [8, 11],
  ] as const
  const path = (a: number, b: number) =>
    `M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {/* top light */}
      <div className="absolute top-[-30%] left-1/2 h-[80vh] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(124_156_255/0.14),transparent_60%)]" />
      <div className="absolute top-[10%] right-[-10%] h-[50vh] w-[50vw] bg-[radial-gradient(closest-side,rgb(167_139_250/0.09),transparent)]" />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.55] [animation:grid-pan_14s_linear_infinite]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(255 255 255 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
        }}
      />

      {/* node graph */}
      <svg
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 60% 55% at 60% 45%, black 20%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 60% 55% at 60% 45%, black 20%, transparent 80%)',
        }}
      >
        <defs>
          <radialGradient id="packet">
            <stop offset="0" stopColor="#b9c6ff" />
            <stop offset="1" stopColor="#7c9cff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <path key={i} d={path(a, b)} stroke="rgb(255 255 255 / 0.07)" strokeWidth="1" />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="3" fill="#141720" stroke="rgb(255 255 255 / 0.25)" />
          </g>
        ))}
        {edges
          .filter((_, i) => i % 3 === 0)
          .map(([a, b], i) => (
            <circle key={`p${i}`} r="6" fill="url(#packet)">
              <animateMotion
                dur={`${3.5 + (i % 4)}s`}
                begin={`${i * 0.7}s`}
                repeatCount="indefinite"
                path={path(a, b)}
              />
            </circle>
          ))}
      </svg>

      {/* fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}
