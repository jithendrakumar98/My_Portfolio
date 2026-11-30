import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown, Code2, Copy, Mail, Menu, X } from 'lucide-react'

type Project = {
  number: string
  title: string
  category: string
  intro: string
  tools: string[]
  contribution: string
  detail: string
}

const navItems = ['About', 'Experience', 'Skills', 'Education', 'Contact']

const skillGroups = [
  ['Application security', 'SAST', 'SCA', 'DAST', 'Vulnerability assessment', 'OWASP Top 10', 'Threat modeling', 'Security remediation'],
  ['Security platforms', 'Checkmarx', 'Snyk', 'Black Duck', 'Qualys', 'Trivy', 'AWS Security Hub', 'Kubebench'],
  ['DevSecOps', 'CI/CD security', 'GitLab CI', 'GitHub Actions', 'Automated scanning', 'Merge request integration', 'Vulnerability tracking'],
  ['Cloud & infrastructure', 'AWS Security', 'AWS IAM', 'AWS SSO', 'Identity Center', 'Databricks SSO', 'Docker', 'Kubernetes', 'Linux'],
]

const projects: Project[] = [
  { number: '01', title: 'Centralized Security\nPosture Dashboard', category: 'Security engineering', intro: 'A single view for security posture, findings and assessment signals gathered from multiple tools.', tools: ['Security tool integrations', 'Assessment scores', 'RBAC', 'Vulnerability tracking'], contribution: 'Dashboard improvements, RBAC enhancements and integrations across the security workflow.', detail: 'Built around the practical need to make findings easier to see, compare and act on without switching between disconnected systems.' },
  { number: '02', title: 'Checkmarx\nApplication Security', category: 'Application security', intro: 'Application security scanning and vulnerability management across source, dependencies and containers.', tools: ['SAST', 'SCA', 'Container Security', 'CVE analysis'], contribution: 'Finding analysis, remediation tracking and evaluation of scanning solutions.', detail: 'Work spans the path from an initial scan result to understanding the issue, investigating the CVE and tracking remediation.' },
  { number: '03', title: 'DevSecOps\nPipeline Security', category: 'DevSecOps', intro: 'Security checks placed closer to the code and delivery workflows where they can be acted on.', tools: ['GitLab CI', 'CI/CD scanning', 'Merge requests', 'Automation'], contribution: 'Security scanning exposure, merge request integration and vulnerability tracking.', detail: 'The focus is on making security part of normal development flow, with useful feedback arriving at the right stage.' },
  { number: '04', title: 'AWS Security\n& Identity', category: 'Cloud security', intro: 'Identity and security visibility across AWS environments and connected services.', tools: ['AWS SSO', 'Identity Center', 'Databricks SSO', 'Security scores'], contribution: 'Cloud identity work, SSO integration and compliance visibility.', detail: 'A set of cloud security activities connecting access management with a clearer view of security and compliance posture.' },
  { number: '05', title: 'Security Findings\n& Remediation', category: 'Security engineering', intro: 'Turning scan output into findings that can be understood, prioritized and tracked toward remediation.', tools: ['Vulnerability analysis', 'CVE investigation', 'Remediation tracking', 'Security assessment'], contribution: 'Finding analysis, prioritization and remediation workflows.', detail: 'The work starts with understanding the finding in context and ends with a clearer path for the team responsible for fixing it.' },
  { number: '06', title: 'Security Tool\nIntegration', category: 'Security operations', intro: 'Connecting security platforms to improve vulnerability visibility across development workflows.', tools: ['Snyk', 'Qualys', 'Black Duck', 'Checkmarx'], contribution: 'Tool evaluation, integrations and security workflow improvements.', detail: 'This work sits at the intersection of platform integration and operational follow-through, helping teams keep security work visible.' },
]

const contactEmail = 'arthimallajithendrakumar@gmail.com'

function SectionLabel({ id, title }: { id: string, title: string }) {
  return <div className="section-label"><span>{id}</span><span>{title}</span></div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState('')
  const [skillFilter, setSkillFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.toLowerCase())).filter((node): node is HTMLElement => !!node)
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    sections.forEach((section) => observer.observe(section))
    const hero = document.querySelector('.hero')
    const heroObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActiveSection('') }, { rootMargin: '-40% 0px -55% 0px' })
    if (hero) heroObserver.observe(hero)
    return () => { observer.disconnect(); heroObserver.disconnect() }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(contactEmail) } catch { return }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    if (data.get('_honey')) return
    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          _subject: `Portfolio message from ${data.get('name')}`,
          _replyto: data.get('email'),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || result.success === 'false' || result.success === false) throw new Error('send failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const visibleSkillGroups = skillFilter === 'All' ? skillGroups : skillGroups.filter(([title]) => title === skillFilter)

  return <div className="site-shell">
    <header className="site-header section-pad">
      <a className="wordmark" href="#top" onClick={closeMenu}><span>JK</span><small>Security engineer</small></a>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className={activeSection === item.toLowerCase() ? 'is-active' : undefined} aria-current={activeSection === item.toLowerCase() ? 'true' : undefined} onClick={closeMenu}>{item}</a>)}
        <a className="nav-resume" href="/resume/resume.pdf" download>Resume <ArrowUpRight size={16} /></a>
      </nav>
      <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
    </header>

    <main id="top">
      <section className="hero section-pad">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Cybersecurity engineer, India</p>
            <h1>I secure applications, pipelines and cloud access</h1>
            <p className="hero-intro">I work across application security, DevSecOps and cloud security, focusing on practical ways to identify vulnerabilities and integrate security into development workflows.</p>
            <div className="hero-actions"><a className="button button-primary" href="#experience">Read my experience <ArrowDownRight size={16} /></a><a className="button button-secondary" href="#contact">Start a conversation <ArrowUpRight size={16} /></a></div>
          </div>
          <figure className="portrait">
            <img src={`${import.meta.env.BASE_URL}images/profile.webp`} alt="Profile" fetchPriority="high" />
            <figcaption><span>Jithendra Kumar</span><span>Cybersecurity engineer</span></figcaption>
          </figure>
        </div>
      </section>

      <section id="about" className="about section-pad section-rule">
        <SectionLabel id="SEC-01" title="About" />
        <div className="about-grid">
          <h2>Security work is context work</h2>
          <div className="about-copy"><p className="lead">My work sits between software teams, security tooling and the systems that connect them.</p><p>I started in cybersecurity as an intern in January 2026 and moved into a full-time Cybersecurity Engineer role in August 2026. Today I work on application security, vulnerability management, cloud identity and the security workflows that help teams act on findings.</p><p>I prefer clear signals over noise: understand what a finding means, make it visible to the right people and help move it toward remediation.</p></div>
        </div>
      </section>

      <section id="experience" className="experience section-pad section-rule">
        <SectionLabel id="SEC-02" title="Experience" />
        <div className="section-heading"><h2>From first findings to full ownership</h2><p>Two roles. One continuous practice of learning how security fits into real delivery environments.</p></div>
        <div className="timeline">
          <article className="timeline-item"><div className="timeline-meta"><span className="timeline-marker">R-01</span><span className="timeline-date">Jan 2026 – Jul 2026</span></div><div className="timeline-content"><p className="eyebrow">Cybersecurity intern</p><h3>Learning the shape of security work</h3><p>I gained practical exposure to application security, vulnerability management and security engineering workflows.</p><ul><li>Application security practices and assessment tools</li><li>SAST and SCA findings, identification and remediation</li><li>DevSecOps, secure development and container security fundamentals</li></ul></div></article>
          <article className="timeline-item current"><div className="timeline-meta"><span className="timeline-marker">R-02</span><span className="timeline-date">Aug 2026 – present</span></div><div className="timeline-content"><p className="eyebrow">Cybersecurity engineer <span className="tag">Full-time</span></p><h3>Making security part of the system</h3><p>Working across application security, DevSecOps, cloud security and security automation.</p><ul className="focus-list"><li><strong>Application security</strong><span>Checkmarx, SAST, SCA, container scanning and CVE analysis</span></li><li><strong>Security integrations</strong><span>Snyk, Qualys, Black Duck and merge request workflows</span></li><li><strong>Cloud identity</strong><span>AWS SSO, Identity Center, Databricks and access management</span></li><li><strong>Remediation</strong><span>Finding prioritization, tracking and clearer ownership</span></li></ul></div></article>
        </div>
      </section>

      <section id="projects" className="projects section-pad section-rule">
        <SectionLabel id="SEC-06" title="Selected work" />
        <div className="section-heading"><h2>Work that makes risk legible</h2><p>Most of this work is internal and confidential. The descriptions stay at the level of systems, responsibilities and decisions rather than pretending there are public demos.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-row" key={project.number}><div className="project-number">{project.number}</div><div className="project-main"><p className="eyebrow">{project.category}</p><h3>{project.title.split('\n').map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h3><p>{project.intro}</p></div><div className="project-aside"><span>Contribution</span><p>{project.contribution}</p><button className="detail-toggle" aria-expanded={activeProject === project.number} onClick={() => setActiveProject(activeProject === project.number ? null : project.number)}>{activeProject === project.number ? 'Close details' : 'Read details'} <ChevronDown size={16} /></button></div>{activeProject === project.number && <div className="project-details"><div><span>Tools & systems</span><p>{project.tools.join(' / ')}</p></div><div><span>Technical detail</span><p>{project.detail}</p></div></div>}</article>)}</div>
      </section>

      <section id="skills" className="skills section-pad section-rule">
        <SectionLabel id="SEC-03" title="Skills" />
        <div className="section-heading"><h2>A working vocabulary</h2><p>A map of the tools and practices I work around. It is an honest record of exposure, not a set of proficiency scores.</p></div>
        <div className="skill-filter" role="group" aria-label="Filter skills">{['All', ...skillGroups.map(([title]) => title)].map((name) => <button key={name} type="button" aria-pressed={skillFilter === name} onClick={() => setSkillFilter(name)}>{name}</button>)}</div>
        <div className="skill-groups">{visibleSkillGroups.map(([title, ...items]) => <div className="skill-group" key={title}><h3>{title}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section id="education" className="education section-pad section-rule">
        <SectionLabel id="SEC-04" title="Education" />
        <div className="education-layout"><div className="degree-mark">B.Tech</div><div><p className="eyebrow">Bachelor of Technology</p><h2>Computer Science &amp; Engineering</h2><p className="education-period">2022 – 2026</p></div><div className="education-note"><p>Formal training in computer science alongside the first chapter of a security engineering career.</p></div></div>
      </section>

      <section id="contact" className="contact section-pad section-rule">
        <SectionLabel id="SEC-05" title="Contact" />
        <div className="contact-layout"><div><h2>Let’s talk about the hard parts</h2><p>For a role, a security problem or a thoughtful exchange about building safer software, send a note.</p><div className="contact-links"><div className="contact-email"><a href={`mailto:${contactEmail}`}><Mail size={16} /> {contactEmail}</a><button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address">{copied ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy</>}</button></div><a href="#contact"><BriefcaseBusiness size={16} /> LinkedIn / placeholder</a><a href="#contact"><Code2 size={16} /> GitHub / placeholder</a></div></div><form className="contact-form" onSubmit={handleSubmit} onChange={() => { if (status === 'sent' || status === 'error') setStatus('idle') }}><label>Your name<input name="name" placeholder="Name" autoComplete="name" required /></label><label>Your email<input name="email" type="email" placeholder="name@company.com" autoComplete="email" required /></label><label>Message<textarea name="message" placeholder="What would you like to discuss?" rows={4} required /></label><input className="honeypot" name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" /><button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : status === 'sent' ? <><Check size={16} /> Sent</> : <>Send a note <ArrowUpRight size={16} /></>}</button><p className={`form-status ${status}`} role="status" aria-live="polite">{status === 'sent' && 'Thanks, your message is in my inbox. I will reply by email.'}{status === 'error' && <>Could not send. Please email me directly at <a href={`mailto:${contactEmail}`}>{contactEmail}</a></>}</p></form></div>
      </section>
    </main>

    <footer className="site-footer section-pad"><span>Jithendra Kumar / Cybersecurity engineer</span><span>© 2026 / India</span><a href="#top">Back to top <ArrowUpRight size={16} /></a></footer>
  </div>
}

export default App
