import { useEffect, useState } from 'react'
import { about, profile, projects, skills, type Project } from './data'

const NAV = [
  { id: 'about', label: '关于' },
  { id: 'skills', label: '技能' },
  { id: 'projects', label: '项目' },
  { id: 'contact', label: '联系' },
]

/** 让带 .reveal 类的元素滚动进入视口时淡入 */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'border-b border-white/10 bg-slate-950/80 backdrop-blur' : ''
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-bold tracking-tight text-white">
          {profile.name}
          <span className="text-brand">.</span>
        </a>
        <ul className="flex gap-6 text-sm text-slate-400">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="transition hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="glow relative flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-5xl px-6">
        <p className="mb-4 font-mono text-sm text-brand">Hi, 我是</p>
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          {profile.name}
        </h1>
        <h2 className="mt-4 bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent sm:text-4xl">
          {profile.role}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-brand px-6 py-3 font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            查看项目
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 px-6 py-3 font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
          >
            GitHub
          </a>
          {profile.resume && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-6 py-3 font-medium text-slate-200 transition hover:border-white/40"
            >
              下载简历
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="reveal mb-12 flex items-center gap-4 text-3xl font-bold text-white">
        {title}
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
      </h2>
      {children}
    </section>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className={`reveal group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-white/[0.06] ${
        p.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-300">{p.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{p.subtitle}</p>
        </div>
        <div className="flex shrink-0 gap-3 text-sm">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
              源码 ↗
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white">
              演示 ↗
            </a>
          )}
        </div>
      </div>
      <p className="mt-4 leading-relaxed text-slate-300">{p.description}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span className="text-brand">▹</span>
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {p.tech.map((t) => (
          <span key={t} className="rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300">
            {t}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" title="关于我">
          <div className="reveal max-w-3xl space-y-4 text-lg leading-relaxed text-slate-300">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title="技术栈">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.title} className="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="mb-4 font-semibold text-white">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-md bg-slate-800 px-3 py-1.5 text-sm text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="项目经历">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </Section>

        <Section id="contact" title="联系我">
          <div className="reveal rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 p-10 text-center">
            <p className="text-lg text-slate-300">正在寻找 Java 后端 / 全栈开发相关机会，欢迎联系！</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block rounded-lg bg-brand px-8 py-3 font-medium text-white transition hover:bg-indigo-500"
            >
              {profile.email}
            </a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Built with React + Tailwind CSS
      </footer>
    </>
  )
}
