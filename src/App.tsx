import { useEffect, useState } from 'react'
import { about, profile, projects, skills, strengths, type Project } from './data'

const NAV = [
  { id: 'projects', label: '项目经历' },
  { id: 'skills', label: '技术栈' },
  { id: 'about', label: '关于我' },
]

/** 滚动监听：高亮当前所在的板块 */
function useActiveSection() {
  const [active, setActive] = useState(NAV[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    )
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    })
    // 滚到页面底部时，最后一个板块可能进不了判定区，这里兜底高亮它
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        setActive(NAV[NAV.length - 1].id)
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return active
}

/** 左侧：一屏看完“我是谁、我擅长什么、怎么联系我” */
function Sidebar({ active }: { active: string }) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-16">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{profile.name}</h1>
        <h2 className="mt-3 text-lg font-semibold text-indigo-300">{profile.role}</h2>
        <p className="mt-2 text-sm text-slate-300">{profile.school}</p>
        <p className="mt-1 text-sm text-slate-300">{profile.intent}</p>
        <p className="mt-3 max-w-sm leading-relaxed text-slate-400">{profile.tagline}</p>

        {/* 核心亮点 */}
        <ul className="mt-8 max-w-sm space-y-3">
          {strengths.map((s) => (
            <li key={s.title} className="rounded-lg border-l-2 border-brand bg-white/[0.03] px-4 py-2.5">
              <p className="text-sm font-semibold text-white">{s.title}</p>
              <p className="text-sm text-slate-400">{s.desc}</p>
            </li>
          ))}
        </ul>

        {/* 目录导航（仅桌面端） */}
        <nav className="mt-10 hidden lg:block">
          <ul className="space-y-3">
            {NAV.map((n) => {
              const on = active === n.id
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="group flex items-center gap-3 text-sm">
                    <span className={`h-px transition-all ${on ? 'w-14 bg-white' : 'w-7 bg-slate-600 group-hover:w-14 group-hover:bg-slate-300'}`} />
                    <span className={on ? 'font-semibold text-white' : 'text-slate-500 group-hover:text-slate-300'}>
                      {n.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {/* 联系方式 */}
      <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
        <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md border border-white/15 px-3 py-1.5 text-slate-300 transition hover:border-white/40 hover:text-white">
          GitHub ↗
        </a>
        <a href={`mailto:${profile.email}`} className="rounded-md border border-white/15 px-3 py-1.5 text-slate-300 transition hover:border-white/40 hover:text-white">
          {profile.email}
        </a>
        {profile.resume && (
          <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-md bg-brand px-3 py-1.5 font-medium text-white transition hover:bg-indigo-500">
            下载简历
          </a>
        )}
      </div>
    </header>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="sticky top-0 z-10 -mx-6 mb-4 bg-slate-950/95 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white backdrop-blur lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
      {children}
    </h2>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const link = p.demo || p.github
  return (
    <article className="group rounded-xl border border-transparent p-5 transition hover:border-white/10 hover:bg-white/[0.04] lg:-mx-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-bold text-white group-hover:text-indigo-300">
          {link ? (
            <a href={link} target="_blank" rel="noreferrer">
              {p.name} <span className="text-sm">↗</span>
            </a>
          ) : (
            p.name
          )}
        </h3>
        <span className="text-xs text-slate-500">{p.subtitle}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.description}</p>
      <ul className="mt-3 space-y-1 text-sm text-slate-300">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <span className="text-brand">▹</span>
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span key={t} className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs text-indigo-300">
            {t}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function App() {
  const active = useActiveSection()

  return (
    <div className="glow min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:flex lg:justify-between lg:gap-12 lg:px-12 lg:py-0">
        <Sidebar active={active} />

        <main className="pt-12 lg:w-[54%] lg:py-16">
          <section id="projects" className="scroll-mt-16">
            <SectionTitle>项目经历</SectionTitle>
            <div className="space-y-2">
              {projects.map((p) => (
                <ProjectCard key={p.name} p={p} />
              ))}
            </div>
          </section>

          <section id="skills" className="mt-14 scroll-mt-16">
            <SectionTitle>技术栈</SectionTitle>
            <dl className="space-y-3">
              {skills.map((g) => (
                <div key={g.title} className="grid gap-2 sm:grid-cols-[6.5rem_1fr]">
                  <dt className="pt-1 text-sm font-medium text-slate-400">{g.title}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-md bg-slate-800/80 px-2.5 py-1 text-sm text-slate-300">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="about" className="mt-14 scroll-mt-16">
            <SectionTitle>关于我</SectionTitle>
            <div className="space-y-3 leading-relaxed text-slate-400">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                正在寻找 <span className="font-medium text-white">Java 后端 / 全栈开发</span> 相关机会，欢迎通过{' '}
                <a href={`mailto:${profile.email}`} className="font-medium text-indigo-300 hover:underline">
                  邮件
                </a>{' '}
                联系我。
              </p>
            </div>
          </section>

          <footer className="mt-16 pb-8 text-xs text-slate-600">
            © {new Date().getFullYear()} {profile.name} · Built with React + Tailwind CSS
          </footer>
        </main>
      </div>
    </div>
  )
}
