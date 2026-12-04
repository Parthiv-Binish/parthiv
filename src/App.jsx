import React, { useState } from 'react';
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Github, Linkedin, Menu, X,
  Terminal, Network, Code2, Database, Server, Activity, Workflow, Cpu,
  ShieldCheck, Layers3, Command, Braces, Radio, FileText
} from 'lucide-react';

const modes = {
  recruiter: {
    label: 'Recruiter',
    eyebrow: 'PROFILE / PROFESSIONAL',
    title: <>I build with an<br/><em>operator’s mindset.</em></>,
    copy: 'An IT professional working across enterprise network operations and software development. I bring operational discipline, technical curiosity and a practical approach to solving problems.',
    cta: 'View experience',
    target: '#experience'
  },
  client: {
    label: 'Client',
    eyebrow: 'COLLABORATION / DELIVERY',
    title: <>From messy problems<br/><em>to useful systems.</em></>,
    copy: 'I enjoy turning real workflows into dependable digital tools — from interfaces and APIs to data, integrations and operational visibility.',
    cta: 'Explore selected work',
    target: '#work'
  },
  developer: {
    label: 'Developer',
    eyebrow: 'ENGINEERING / BUILDS',
    title: <>Curious about systems.<br/><em>Serious about craft.</em></>,
    copy: 'Explore the things I build, the tools I work with and the engineering decisions behind practical software and connected systems.',
    cta: 'Explore engineering work',
    target: '#work'
  }
};

const projects = [
  {
    id: '01', name: 'VALO Community', category: 'COMMUNITY PLATFORM',
    state: 'BUILDING IN PUBLIC', accent: 'violet',
    description: 'A home for the VALORANT community — bringing streamer discovery, creator profiles and community conversations into one place.',
    contribution: 'Product design · Frontend · Platform integration',
    stack: ['React', 'Vite', 'Supabase', 'YouTube API', 'Kick'],
    repo: 'https://github.com/Parthiv-Binish/valo-community',
    live: 'https://letsbuildvalocommunity.vercel.app/',
    mark: 'VC'
  },
  {
    id: '02', name: 'NetPulse', category: 'NETWORK OBSERVABILITY',
    state: 'IN DEVELOPMENT', accent: 'green',
    description: 'A network availability monitor designed for real environments — from public endpoints to private LAN devices, with location-aware organisation and lightweight agents.',
    contribution: 'System design · Web application · Monitoring workflows',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Python', 'ICMP'],
    repo: 'https://github.com/Parthiv-Binish/NetPulse',
    mark: 'NP'
  },
  {
    id: '03', name: 'GreenGrid Solar', category: 'CLIENT PLATFORM / CASE STUDY',
    state: 'DESIGN & IMPLEMENTATION', accent: 'orange',
    description: 'A connected operations concept for a residential solar business, mapping the journey from enquiry and site visit through installation, service and customer follow-up.',
    contribution: 'Workflow analysis · Product architecture · Application design',
    stack: ['React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'Redis'],
    repo: 'https://github.com/Parthiv-Binish/Kerala-Solar',
    live: 'https://kerala-solar-showcase.vercel.app/',
    mark: 'GG'
  }
];

const groups = [
  { icon: Code2, name: 'Application engineering', detail: 'Interfaces, services and APIs', items: ['JavaScript', 'Python', 'React', 'Vite', 'Node.js', 'FastAPI', 'NestJS', 'Django', 'REST APIs', 'HTML / CSS'] },
  { icon: Database, name: 'Data & platforms', detail: 'Persistence, tooling and delivery', items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Redis', 'Linux', 'Git', 'Vercel', 'Render'] },
  { icon: Network, name: 'Infrastructure & operations', detail: 'Monitoring, networks and service workflows', items: ['Cisco DNA Center', 'Cisco vManage', 'ThousandEyes', 'Datadog', 'ServiceNow', 'Nagios', 'Infoblox', 'Vertiv SiteScan', 'EcoStruxure'] }
];

function OutLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={14}/></a>;
}

function Project({ project }) {
  return <article className="project-row">
    <div className="project-index">{project.id}</div>
    <div className={'project-mark ' + project.accent}>{project.mark}</div>
    <div className="project-body">
      <div className="project-meta"><span>{project.category}</span><span className="project-state"><i/> {project.state}</span></div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p className="contribution">{project.contribution}</p>
      <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    </div>
    <div className="project-actions">
      <OutLink href={project.repo}>Source</OutLink>
      {project.live && <OutLink href={project.live}>Live project</OutLink>}
    </div>
  </article>;
}

function App() {
  const [mode, setMode] = useState('recruiter');
  const [menuOpen, setMenuOpen] = useState(false);
  const current = modes[mode];
  const closeMenu = () => setMenuOpen(false);
  const year = new Date().getFullYear();

  return <div className="site-shell">
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Parthiv home"><span className="wordmark-icon">P<span>.</span></span><span className="wordmark-name">PARTHIV<small>PERSONAL / STUDIO / SYSTEMS</small></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
        <a href="#profile" onClick={closeMenu}>Profile</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#work" onClick={closeMenu}>Work</a><a href="#stack" onClick={closeMenu}>Stack</a><a href="#contact" onClick={closeMenu} className="nav-cta">Start a conversation <ArrowUpRight size={13}/></a>
      </nav>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-top"><span><i className="live-dot"/> DIGITAL HOME / 001</span><span>INDEPENDENT BUILDER · INDIA</span></div>
        <div className="hero-layout">
          <div className="hero-main">
            <p className="eyebrow"><Terminal size={13}/> NETWORKS / SOFTWARE / PRODUCT THINKING</p>
            <h1>{current.title}</h1>
            <p className="hero-copy">{current.copy}</p>
            <div className="hero-buttons"><a href={current.target} className="button-primary">{current.cta}<ArrowDownRight size={16}/></a><OutLink href="https://github.com/Parthiv-Binish" className="text-link"><Github size={15}/> GitHub</OutLink></div>
          </div>
          <aside className="identity-panel">
            <div className="panel-head"><span>VISITOR MODE</span><Command size={14}/></div>
            <p className="panel-prompt">Choose your entry point<span>_</span></p>
            <div className="mode-list">{Object.entries(modes).map(([key, item], index) => <button key={key} onClick={() => setMode(key)} className={mode === key ? 'mode-option active' : 'mode-option'}><span className="mode-number">0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={14}/></button>)}</div>
            <div className="panel-foot"><span>NOW VIEWING</span><strong>{current.eyebrow}</strong></div>
          </aside>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span><span>DESIGNED FOR PEOPLE, BUILT WITH SYSTEMS IN MIND</span></div>
      </section>

      <section className="section profile" id="profile">
        <div className="section-rail"><span>01 / PROFILE</span><span>THE PERSON BEHIND THE WORK</span></div>
        <div className="section-main">
          <p className="section-kicker">A short introduction</p>
          <h2>One foot in operations.<br/><em>One foot in building.</em></h2>
          <div className="profile-grid"><p>I’m Parthiv — an IT professional working in Network Operations at Tata Consultancy Services, supporting an enterprise environment for the TMNA project. My work centres on monitoring, incident triage, troubleshooting coordination and communication with site teams and service providers.</p><p>Outside operations, I build applications and explore product ideas — from frontend experiences and backend APIs to databases, integrations and end-to-end workflows. I value clear architecture, dependable behaviour and interfaces people can use without friction.</p></div>
          <div className="principles"><div><span>01</span><strong>Understand the real problem</strong></div><div><span>02</span><strong>Keep the system maintainable</strong></div><div><span>03</span><strong>Make the experience usable</strong></div></div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-rail"><span>02 / EXPERIENCE</span><span>PROFESSIONAL PRACTICE</span></div>
        <div className="section-main">
          <p className="section-kicker">Where I work</p>
          <div className="experience-card"><div className="experience-date">AUG 2025 — PRESENT</div><div className="experience-content"><div className="company-line"><span className="company-mark">T</span><div><h3>Tata Consultancy Services</h3><p>Infrastructure Support Engineer · Network Operations · TMNA Project</p></div></div><p className="experience-summary">Supporting enterprise network operations — monitoring network health, reviewing alerts, triaging incidents and coordinating with site teams, ISPs and vendors through investigation and service restoration.</p><div className="responsibility-grid"><span>Network & infrastructure monitoring</span><span>Incident triage and escalation</span><span>Connectivity troubleshooting coordination</span><span>Operational reporting and stakeholder updates</span></div></div></div>
          <div className="ops-note"><Activity size={17}/><span>Grounded in live enterprise environments, process discipline and cross-team coordination.</span></div>
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-rail"><span>03 / SELECTED WORK</span><span>PROJECTS / EXPERIMENTS / CASE STUDIES</span></div>
        <div className="section-main"><div className="work-heading"><div><p className="section-kicker">A few things taking shape</p><h2>Ideas become useful<br/><em>when they meet reality.</em></h2></div><span className="work-count">03 / BUILDS</span></div><div className="project-list">{projects.map(project => <Project key={project.id} project={project}/>)}</div><div className="work-footer"><span>MORE REPOSITORIES, EXPERIMENTS & NOTES</span><OutLink href="https://github.com/Parthiv-Binish">Explore GitHub <ArrowRight size={14}/></OutLink></div></div>
      </section>

      <section className="section stack" id="stack">
        <div className="section-rail"><span>04 / TOOLKIT</span><span>TECHNOLOGY & PRACTICE</span></div>
        <div className="section-main"><p className="section-kicker">Different layers, one connected picture</p><h2>Tools are only useful<br/><em>when the thinking is sound.</em></h2><div className="stack-grid">{groups.map(group => {const Icon = group.icon; return <article className="stack-card" key={group.name}><div className="stack-card-head"><Icon size={18}/><span>CAPABILITY / {group.name.toUpperCase()}</span></div><h3>{group.name}</h3><p>{group.detail}</p><div className="stack-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>})}</div><div className="workflow"><div className="workflow-icon"><Workflow size={18}/></div><div><span>BUILD & DELIVERY WORKFLOW</span><p>GitHub · VS Code · Vercel · Render · AI-assisted tooling</p></div><small>AI is a tool in the workflow — not the identity.</small></div></div>
      </section>

      <section className="section education">
        <div className="section-rail"><span>05 / FOUNDATION</span><span>EDUCATION</span></div>
        <div className="section-main education-grid"><div><p className="section-kicker">Academic background</p><h2>Grounded in<br/><em>computing.</em></h2></div><div className="education-detail"><span>2022 — 2025</span><h3>Bachelor of Computer Applications</h3><p>St. Joseph’s Academy of Higher Education & Research</p><p>Mahatma Gandhi University</p><div className="certification"><ShieldCheck size={15}/> CCSA · Cyber Security Analytics</div></div></div>
      </section>

      <section className="contact" id="contact"><div className="contact-top"><span>06 / CONTACT</span><span>OPEN TO MEANINGFUL WORK</span></div><div className="contact-main"><p className="section-kicker">Have a problem worth solving?</p><h2>Let’s build<br/><em>something useful.</em></h2><p>For professional opportunities, project enquiries or technical conversations, feel free to reach out.</p><div className="contact-actions"><OutLink href="https://www.linkedin.com/in/parthiv-binish/" className="contact-button"><Linkedin size={16}/> Connect on LinkedIn <ArrowUpRight size={14}/></OutLink><OutLink href="https://github.com/Parthiv-Binish" className="contact-github"><Github size={16}/> Browse GitHub <ArrowUpRight size={14}/></OutLink></div></div><footer className="site-footer"><a className="footer-brand" href="#top">P<span>.</span> PARTHIV</a><span>PERSONAL / STUDIO / SYSTEMS</span><span>© {year} PARTHIV BINISH</span><a href="#top">BACK TO TOP ↑</a></footer></section>
    </main>
  </div>;
}

export default App;
