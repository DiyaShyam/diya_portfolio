import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { activities, dates, images, links, projects, skills, socialLinks } from './content'
import { ScrollSculpture } from './ScrollSculpture'
import { PortfolioMotion } from './PortfolioMotion'
import { Robot } from './Robot'

const nav = [['about','About'],['skills','Skills'],['work','Work'],['experience','Experience'],['contact','Contact']]
const number = (i: number) => String(i).padStart(2, '0')
const wrap = 'mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[6%]'
const section = 'py-20 lg:py-28'

function Placeholder({ id, label, tone = 'paper', className = '' }: { id: string; label: string; tone?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <figure className={`placeholder ${tone} ${className}`}>
    {images[id] && !failed ? <img src={images[id]} alt={label} loading={id === 'portrait' ? 'eager' : 'lazy'} onError={() => setFailed(true)} /> : <>
      <svg viewBox="0 0 500 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth=".85">
          {tone === 'water' ? Array.from({ length: 25 }, (_, i) => <path key={i} d={`M-40 ${95+i*12} Q130 ${-50+i*19} 255 ${160+i*8} T550 ${120+i*14}`} />)
            : tone === 'sensor' ? Array.from({ length: 90 }, (_, i) => <circle key={i} cx={48 + i % 10 * 45} cy={66 + Math.floor(i / 10) * 44} r={5 + 14 / (1 + Math.hypot(i % 10 - 5, Math.floor(i / 10) - 4))} />)
            : tone === 'flight' ? <><path d="M40 335Q120 75 390 148T470 310M80 160Q300 75 390 148T445 365M40 335Q290 470 470 310" strokeDasharray="5 6" />{[[40,335],[390,148],[470,310],[80,160],[445,365]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="7" />)}</>
            : tone === 'records' ? <><path d="M115 130h135v110h146M115 350h135V240" />{[[115,130],[115,350],[250,240],[396,240]].map(([x,y]) => <rect key={`${x}-${y}`} x={x-36} y={y-24} width="72" height="48" rx="3" />)}</>
            : Array.from({ length: 20 }, (_, i) => <ellipse key={i} cx={250 + i * 2} cy={235 - i * 2} rx={45 + i * 8} ry={95 + i * 5} transform={`rotate(${-39 + i * 4} 250 235)`} />)}
        </g>
        <path d="M250 45v385M53 235h394" stroke="currentColor" strokeWidth=".5" strokeDasharray="3 7" />
      </svg>
      {id === 'portrait' && <ScrollSculpture />}
      <span className="registration top-4 left-5" aria-hidden="true">+</span><span className="registration bottom-4 right-5" aria-hidden="true">+</span>
      <figcaption className="eyebrow">{label}</figcaption>
    </>}
  </figure>
}

function Heading({ index, label, title }: { index: string; label: string; title: string }) {
  return <div className="mb-9 lg:mb-12"><p className="eyebrow accent mb-4 flex items-center gap-4"><span>{index} — {label}</span><span className="heading-line" aria-hidden="true" /></p><h2 className="display section-title">{title}</h2></div>
}

function External({ id, label }: { id: string; label: string }) {
  return links[id] ? (
    <a
      className="text-link"
      href={links[id]}
      target={id === 'Email' ? undefined : '_blank'}
      rel="noopener noreferrer"
    >
      {label} ↗
    </a>
  ) : (
    <span className="pending">{label} · To be added</span>
  )
}

const css = (o: Record<string, number>) => o as CSSProperties

function ProjectsFan() {
  const root = useRef<HTMLElement>(null)
  const [act, setAct] = useState(0)
  const n = projects.length
  useEffect(() => {
    const el = root.current!
    let f = 0
    const update = () => {
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)))
      el.style.setProperty('--p', String(p)); el.style.setProperty('--act', String(p * (n - 1)))
      setAct(Math.round(p * (n - 1)))
    }
    const on = () => { cancelAnimationFrame(f); f = requestAnimationFrame(update) }
    update(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(f) }
  }, [n])
  const jump = (i: number) => { const el = root.current!; scrollTo({ top: el.getBoundingClientRect().top + scrollY + (i / (n - 1)) * (el.offsetHeight - innerHeight), behavior: 'smooth' }) }
  const word = [...'PROJECTS'], p = projects[act]
  return <section id="work" tabIndex={-1} ref={root} className="fan" style={{ height: `${100 + n * 80}vh` }}>
    <div className="fan-pin">
      <div className="fan-top"><span>Welcome<br />to my</span><span>Diya Abdul Shyam</span><span>Selected work<br />{number(act + 1)} / {number(n)}</span></div>
      <div className="fan-bar" aria-hidden="true" />
      <h2 className="fan-title" aria-label="Projects">{[0, 1].map(r => <span key={r} aria-hidden="true" className={`fan-row ${r ? 'out' : ''}`}>{word.map((c, k) => <i key={k} style={css({ '--k': k })}>{c}</i>)}</span>)}</h2>
      <div className="fan-cards">{projects.map((q, i) => <button key={q.tone} className="fan-card" aria-current={i === act} aria-label={`Show project: ${q.title}`} style={css({ '--i': i })} onClick={() => jump(i)}>
        <Placeholder id={q.tone} label="Project preview" tone={q.tone} />
        <span className="fan-label"><em>{number(i + 1)}</em>{q.title.split(':')[0]}</span></button>)}</div>
      <div className="fan-info" key={act}>
        <div><p className="eyebrow accent mb-2">{number(act + 1)} — Project{p.year && ` / ${p.year}`}</p><h3 className="display project-title">{p.title}</h3></div>
        <div><p className="secondary">{p.description}</p>
          <ul aria-label="Technologies and subjects" className="my-3 flex flex-wrap gap-2">{p.tags.split(' · ').map(tag => <li className="tag" key={tag}>{tag}</li>)}</ul>
          <details className="rule"><summary>Project details</summary>{p.details && <ul className="list-disc space-y-2 pl-5 pb-3">{p.details.map(d => <li key={d}>{d}</li>)}</ul>}
            <div className="flex flex-wrap gap-x-5 pb-3">{p.links.map(label => <External key={label} id={`${p.tone}:${label}`} label={label} />)}</div></details></div>
      </div>
    </div>
  </section>
}

function Activities() {
  return <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
    <ol>{activities.map((x, i) => <li key={x.key}><details className="rule">
      <summary className="grid cursor-pointer grid-cols-[2.5rem_1fr] gap-3 py-4"><span className="eyebrow accent pt-1">{number(i + 1)}</span><h3 className="display text-2xl">{x.title}</h3></summary>
      <div className="pb-5 pl-[3.25rem]">{x.detail && <p className="secondary">{x.detail}</p>}<p className="secondary">{x.about || 'Details to be added.'}</p></div>
    </details></li>)}</ol>
    <div className="self-start lg:sticky lg:top-24">
      <Placeholder id="hackathons" label="Hackathons" className="aspect-[4/3]" />
    </div>
  </div>
}

// The contact form talks to the FastAPI backend (see the backend folder). Set VITE_API_URL when you deploy.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  
const [errorMessage, setErrorMessage] = useState('')

const submit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  const form = e.currentTarget
  const d = new FormData(form)

  setState('sending')
  setErrorMessage('')

  try {
    const r = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: d.get('name'),
        email: d.get('email'),
        message: d.get('message'),
        website: d.get('website')
      })
    })

    if (!r.ok) {
      const error = await r.json()
      throw new Error(JSON.stringify(error.detail || error))
    }

    setState('sent')
    form.reset()
  } catch (error) {
    setState('error')
    setErrorMessage(error instanceof Error ? error.message : 'Unknown error')
  }
}

  return <form className="cf" onSubmit={submit}>
    <p className="eyebrow accent mb-5">Send me a message</p>
    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="cf-honey" aria-hidden="true" />
    <label><span className="eyebrow">Name</span><input name="name" required placeholder="Your name" autoComplete="name" /></label>
    <label><span className="eyebrow">Email</span><input name="email" type="email" required placeholder="your@email.com" autoComplete="email" /></label>
    <label><span className="eyebrow">Message</span><textarea name="message" required rows={4} placeholder="Tell me about your project..." /></label>
    <button className="button primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send Message'} <span aria-hidden="true">→</span></button>
    <p className="cf-status" role="status" aria-live="polite">{state === 'sent' && 'Thank you! Your message has been sent.'}{state === 'error' && `Error: ${errorMessage}`}</p>
  </form>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  useEffect(() => { document.title = 'Diya Abdul Shyam — Portfolio' }, [])
  return <>
    <PortfolioMotion />
    <a className="skip" href="#main">Skip to content</a>
    <header id="top" className="border-b border-[var(--line)]">
      <div className={`${wrap} relative flex min-h-[76px] items-center justify-between gap-4`}>
        <div className="flex items-center gap-4"></div>
        <nav aria-label="Main navigation" id="navigation" className={`site-nav ${menu ? 'open' : ''}`} onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); document.getElementById('menu-button')?.focus() } }}>
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => { setMenu(false); document.getElementById(id)?.focus({ preventScroll: true }) }}>{label}</a>)}
        </nav>
        <a className="header-cta hidden lg:inline-flex" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        <button id="menu-button" className="button outline lg:hidden" aria-controls="navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}><span key={String(menu)}>{menu ? 'Close' : 'Menu'}</span></button>
      </div>
    </header>
    <main id="main">
      <section aria-labelledby="hero-title" className={`${wrap} hero`}>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow accent mb-7 flex items-center gap-3"><span className="dot" /> Independent portfolio <span className="hairline" /> 01</p>
            <h1 id="hero-title" className="display hero-title"><span>Diya</span>{' '}<span>Abdul Shyam</span></h1>
            <p className="hero-rule" aria-hidden="true"><span>✦</span><i /></p>
            <p className="tagline mt-7">Building thoughtful digital experiences through code, creativity and curiosity.</p>
            <p className="roles mt-4">Computer Science Student <span> / </span> Freelance Web Developer</p>
            <p className="signature" aria-hidden="true">Diya Shyam</p>
            <div className="mt-8 flex flex-wrap gap-3"><a className="button primary" href="#work">Explore My Work <span aria-hidden="true">↘</span></a><a className="button outline" href="#contact">Let’s Work Together <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="portrait-wrap">
            <div className="eyebrow flex justify-end gap-2 pb-3"><span>Personal archive</span></div>
            <Placeholder id="portrait" label="Portrait of Diya" tone="portrait" />
            <div className="eyebrow flex justify-between gap-3 pt-3"><span>Diya Abdul Shyam</span><span>VIT Vellore, India</span></div>
          </div>
        </div>
        <div className="hero-footer"><a className="eyebrow" href="#about">↓ &nbsp; Scroll to explore</a><span className="eyebrow hidden sm:inline">Code &nbsp; / &nbsp; Creativity &nbsp; / &nbsp; Curiosity</span></div>
      </section>

      <section id="about" tabIndex={-1} className="band"><div className={`${wrap} ${section}`}>
        <Heading index="02" label="About & education" title="A little about me." />
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <div><p className="editorial-copy">I’m Diya, a Computer Science student at VIT Vellore, born in Kerala and raised in Abu Dhabi. Growing up across different environments has shaped the way I see the world, making me curious, adaptable and open to new perspectives. I’m someone who enjoys exploring ideas, understanding how things work and finding creative ways to solve problems. I have a growing interest in technology and web development, where I enjoy bringing together logic, creativity and design to build meaningful digital experiences. I’m always eager to learn, experiment and turn the things I imagine into something real.</p>
          <div className="mt-9 grid grid-cols-2 gap-4">
            <div><Placeholder id="school" label="Bright Riders School, Abu Dhabi" className="aspect-[4/3]" /><p className="eyebrow mt-3">Bright Riders School / Abu Dhabi</p></div>
            <div><Placeholder id="college" label="VIT Vellore campus" className="aspect-[4/3]" /><p className="eyebrow mt-3">VIT Vellore / Tamil Nadu</p></div>
          </div></div>
          <div>
            <h3 className="eyebrow accent mb-4">Education timeline</h3>
            {[['BTech Computer Science and Engineering','VIT Vellore, India','Currently pursuing'],['Schooling','Bright Riders School, Abu Dhabi, UAE','Physics, Chemistry, Mathematics and Computer Science'],['Originally from','Kerala, India','']].map(([title, place, detail]) => <article className="rule py-4" key={title}><h4 className="display text-2xl">{title}</h4><p>{place}</p>{detail && <p className="secondary">{detail}</p>}{dates[title] && <p>{dates[title]}</p>}</article>)}
            <h3 className="eyebrow accent mt-7 mb-3">Interests</h3><p className="secondary">Freelance web development, business and e-commerce websites, Python and Data Science, Machine Learning, Algorithms and Object-Oriented Programming, and creative problem-solving.</p>
          </div>
        </div>
      </div></section>

      <section id="skills" tabIndex={-1}><div className={`${wrap} ${section}`}>
        <Heading index="03" label="Skills" title="Tools of the trade." />
        <div className="grid gap-x-16 md:grid-cols-2">{skills.map(([title, list], i) => <article className="rule grid grid-cols-[2.5rem_1fr] gap-3 py-6" key={title}><span className="eyebrow accent pt-2">{number(i + 1)}</span><div><h3 className="display mb-3 text-3xl">{title}</h3><p className="leading-relaxed">{list.split(' · ').map((skill, j) => <span key={skill}>{j > 0 && ' · '}<span className="skill-token">{skill}</span></span>)}</p></div></article>)}</div>
      </div></section>

      <ProjectsFan />

      <section id="experience" tabIndex={-1} className="band"><div className={`${wrap} ${section}`}>
        <Heading index="05" label="Experience & activities" title="Beyond the classroom." />
        <Activities />
      </div></section>

      <section id="contact" tabIndex={-1} className="band"><div className={`${wrap} ${section}`}>
        <Heading index="06" label="Let’s work together" title="Have a business idea? Let’s build something great." />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="editorial-copy">I’m open to freelance website development and digital collaborations with startups, small businesses, entrepreneurs and e-commerce brands.</p>
            <a className="button primary mt-7" href={socialLinks.email}>Let’s Talk <span aria-hidden="true">↗</span></a>
            <div className="robot-stage"><Robot /></div>
          </div>
          <div id="contact-links" tabIndex={-1}>
            <p className="eyebrow accent mb-4">Ways to connect</p>
            <div className="flex flex-wrap gap-x-5">{[['Email', socialLinks.email], ['LinkedIn', socialLinks.linkedin], ['GitHub', socialLinks.github], ['Instagram', socialLinks.instagram]].map(([label, href]) => <a key={label} className="text-link" href={href} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">{label} ↗</a>)}</div>
            <ContactForm />
          </div>
        </div>
      </div></section>
    </main>
    <footer className="dark"><div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5`}><p>© {new Date().getFullYear()} Diya Abdul Shyam</p><a className="text-link" href="#top">Back to top ↑</a></div></footer>
  </>
}