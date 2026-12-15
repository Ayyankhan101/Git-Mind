import Aurora from '@/components/Aurora';
import SplitText from '@/components/SplitText';
import ShinyText from '@/components/ShinyText';
import CountUp from '@/components/CountUp';
import SpotlightCard from '@/components/SpotlightCard';
import LogoLoop from '@/components/LogoLoop';
import Magnet from '@/components/Magnet';
import StarBorder from '@/components/StarBorder';
import AnimatedContent from '@/components/AnimatedContent';
import ClickSpark from '@/components/ClickSpark';
import { useSyncExternalStore, type ComponentProps } from 'react';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCE_QUERY);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

/** Scroll/entrance reveal that renders a plain wrapper when the user prefers reduced motion. */
function Reveal(props: ComponentProps<typeof AnimatedContent>) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={props.className}>{props.children}</div>;
  return <AnimatedContent {...props} />;
}

const REPO = 'https://github.com/Ayyankhan101/Git-Mind';
const DEMO = 'https://gitmind-frontend.pages.dev';

const features = [
  { tag: 'SAST', title: 'Security auditor', body: 'semgrep scan triaged by an LLM. Findings ranked Critical to Low, each with an exploit scenario and a fix.' },
  { tag: 'OSV', title: 'CVE scanner', body: 'Checks lockfiles against OSV.dev across PyPI, npm, Cargo, Go, Ruby and PHP. Parsers run in Rust.' },
  { tag: 'MERMAID', title: 'Architecture diagram', body: 'A component graph built from 24K tokens of context. Pan, zoom and go fullscreen.' },
  { tag: 'WEB3', title: 'Solidity audit', body: 'solang-parser extracts the AST, then an LLM triages reentrancy, access control and oracle manipulation.' },
  { tag: 'RAG', title: 'Chat with the codebase', body: 'Hybrid search (ChromaDB + BM25), cross-encoder reranking, streaming answers with source badges.' },
  { tag: 'PR', title: 'PR review and impact', body: 'Paste a PR URL. Get file:line issues, a verdict, and a merge-risk prediction.' },
  { tag: 'FIX', title: 'Auto-fix pull requests', body: 'Generate a unified diff from the LLM and RAG context, then open the PR in one click.' },
  { tag: 'CRISIS', title: 'Crisis mode', body: 'CEO, Legal and Engineering agents debate a live incident. A reporter publishes if they stall.' },
];

const stats = [
  { to: 9, label: 'parallel agents' },
  { to: 25, label: 'API endpoints' },
  { to: 608, label: 'backend tests' },
  { to: 192, label: 'frontend tests' },
];

const steps = [
  { n: '01', title: 'Enter a username', body: 'Point Git-Mind at a GitHub user or repo. Add a PAT in the command bar for private repos.' },
  { n: '02', title: '9 agents run in parallel', body: 'A LangGraph DAG fans out: architecture, API, security, CVE, git, Solidity, code audit, summary and RAG indexing.' },
  { n: '03', title: 'Read, ask, fix, share', body: 'Watch the health grade stream in, chat with the code, open fix PRs, export a PDF or share a link.' },
];

const stack = ['FastAPI', 'LangGraph', 'Groq', 'ChromaDB', 'Rust · PyO3', 'semgrep', 'React', 'Qdrant', 'Axum'];
const logos = stack.map((s) => ({
  node: <span className="font-mono text-sm tracking-wide text-ink-2 whitespace-nowrap">{s}</span>,
  title: s,
}));

function BgImage({ src, blur = 3, opacity = 0.55, className = '' }: { src: string; blur?: number; opacity?: number; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      draggable={false}
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full select-none object-cover ${className}`}
      style={{ filter: `blur(${blur}px) saturate(1.2)`, opacity, maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)' }}
    />
  );
}

const container = 'mx-auto w-full max-w-6xl px-6';
const eyebrow = 'font-mono text-xs uppercase tracking-[0.2em] text-primary';

export default function App() {
  const reduce = useReducedMotion();
  return (
    <ClickSpark sparkColor="#8b7fe8" sparkCount={9} sparkRadius={22} duration={500} disabled={reduce}>
      <div className="min-h-screen overflow-x-clip bg-bg">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-bg/70 backdrop-blur-xl">
          <nav className={`${container} flex h-14 items-center justify-between`} aria-label="Primary">
            <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid size-6 place-items-center rounded-md bg-primary text-[13px] font-bold text-bg">G</span>
              Git-Mind
            </a>
            <div className="hidden items-center gap-7 text-sm text-ink-2 md:flex">
              <a className="transition-colors hover:text-ink" href="#features">Features</a>
              <a className="transition-colors hover:text-ink" href="#how">How it works</a>
              <a className="transition-colors hover:text-ink" href="#stack">Stack</a>
            </div>
            <a href={REPO} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-ink-2 transition-colors hover:border-primary/50 hover:text-ink">
              GitHub
            </a>
          </nav>
        </header>

        <main id="top">
          {/* HERO */}
          <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-14">
            <div className="absolute inset-0 -z-10" aria-hidden>
              {!reduce && <Aurora colorStops={['#8b7fe8', '#7c6fe0', '#60a5fa']} amplitude={1.1} blend={0.6} speed={0.5} brightness={1.2} />}
              <div className="absolute inset-0 bg-gradient-to-b from-bg/0 via-bg/30 to-bg" />
            </div>
            <BgImage src="/bg/graph-a.svg" blur={3} opacity={0.55} />
            <div className={`${container} py-24 text-center`}>
              <Reveal distance={20} duration={0.7} trigger="mount">
                <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs backdrop-blur">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <ShinyText text="v1.2.0 · 9 agents · open source" color="#a8a7b3" shineColor="#ffffff" speed={3} />
                </div>
              </Reveal>
              {reduce ? (
                <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl md:text-7xl">Understand any repo in one run.</h1>
              ) : (
              <SplitText
                tag="h1"
                text="Understand any repo in one run."
                splitType="words"
                effect="rise"
                trigger="load"
                delay={60}
                className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl md:text-7xl"
                textAlign="center"
              />
              )}
              <Reveal distance={16} delay={0.5} duration={0.8} trigger="mount">
                <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-2">
                  Enter a GitHub username. Nine AI agents run in parallel and return architecture diagrams, security audits, CVE scans, code analysis and a shareable report.
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <Magnet magnetStrength={4} padding={60}>
                    <StarBorder as="a" href={DEMO} target="_blank" rel="noreferrer" color="#8b7fe8" theme="dark" backgroundColor="#7c6fe0" textColor="#08090e" className="px-7 py-3.5 text-base font-semibold">
                      Try the live demo
                    </StarBorder>
                  </Magnet>
                  <a href={REPO} target="_blank" rel="noreferrer" className="rounded-full px-6 py-3.5 text-base text-ink-2 transition-colors hover:text-ink">
                    View source →
                  </a>
                </div>
                <p className="mt-6 font-mono text-xs text-ink-3">⌘K opens the command palette · private repos via PAT</p>
              </Reveal>
            </div>
          </section>

          {/* STATS */}
          <section className="border-y border-white/5 bg-surface/60">
            <div className={`${container} grid grid-cols-2 gap-y-8 py-12 md:grid-cols-4`}>
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-5xl font-semibold tracking-tight">
                    <CountUp to={s.to} duration={1.6} />
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-3">{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* FEATURES */}
          <section id="features" className="relative isolate overflow-hidden py-28">
            <BgImage src="/bg/graph-b.svg" blur={10} opacity={0.35} />
            <div className={container}>
              <Reveal distance={24}>
                <p className={eyebrow}>What it does</p>
                <h2 className="mt-3 max-w-2xl text-balance text-4xl font-semibold tracking-tight md:text-5xl">One run. Every angle on your codebase.</h2>
              </Reveal>
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((f, i) => (
                  <Reveal key={f.title} distance={30} delay={(i % 4) * 0.08}>
                    <SpotlightCard className="h-full rounded-2xl border border-white/[0.07] bg-surface p-6" spotlightColor="rgba(124,111,224,0.28)">
                      <span className="font-mono text-[11px] tracking-widest text-primary">{f.tag}</span>
                      <h3 className="mt-3 text-lg font-medium">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{f.body}</p>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* HOW */}
          <section id="how" className="relative isolate overflow-hidden border-t border-white/5 bg-surface/40 py-28">
            <BgImage src="/bg/graph-a.svg" blur={14} opacity={0.22} className="scale-x-[-1]" />
            <div className={container}>
              <Reveal distance={24}>
                <p className={eyebrow}>How it works</p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">From username to report in three steps.</h2>
              </Reveal>
              <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
                {steps.map((s, i) => (
                  <Reveal key={s.n} delay={i * 0.1} distance={20}>
                    <li className="h-full list-none bg-bg p-8">
                      <span className="font-mono text-sm text-primary">{s.n}</span>
                      <h3 className="mt-4 text-xl font-medium">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-2">{s.body}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          {/* STACK */}
          <section id="stack" className="py-24">
            <div className={container}>
              <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-ink-3">Built with</p>
              <div className="mt-8">
                <LogoLoop logos={logos} speed={50} gap={56} logoHeight={24} fadeOut fadeOutColor="#08090e" pauseOnHover ariaLabel="Technology stack" />
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="relative isolate overflow-hidden border-t border-white/5 py-32">
            <div className="absolute inset-0 -z-10 opacity-60" aria-hidden>
              {!reduce && <Aurora colorStops={['#7c6fe0', '#60a5fa', '#7c6fe0']} amplitude={0.8} speed={0.4} direction="bottom" />}
              <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/40 to-bg" />
            </div>
            <BgImage src="/bg/graph-b.svg" blur={6} opacity={0.4} className="scale-x-[-1]" />
            <div className={`${container} text-center`}>
              <Reveal distance={24}>
                <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">Point it at a repo. See what it finds.</h2>
                <p className="mx-auto mt-5 max-w-xl text-ink-2">Free to try, Apache 2.0, self-hostable with one <code className="font-mono text-ink">docker compose up</code>.</p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Magnet magnetStrength={4} padding={60}>
                    <a href={DEMO} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-primary px-8 py-3.5 font-medium text-bg transition-colors hover:bg-primary-hover">
                      Launch Git-Mind
                    </a>
                  </Magnet>
                  <a href={REPO} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-8 py-3.5 text-ink transition-colors hover:border-white/30">
                    Star on GitHub
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/5 py-10">
          <div className={`${container} flex flex-col items-center justify-between gap-4 text-sm text-ink-3 sm:flex-row`}>
            <span>© 2026 Git-Mind · Apache 2.0</span>
            <span>Built by <a className="text-ink-2 hover:text-ink" href="https://github.com/Ayyankhan101" target="_blank" rel="noreferrer">Ayyankhan101</a></span>
          </div>
        </footer>
      </div>
    </ClickSpark>
  );
}
