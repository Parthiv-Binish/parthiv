import React, { useState } from 'react';
import {
  ArrowDown, ArrowUpRight, ArrowRight, Github, Linkedin, Menu, X,
  Network, Code2, Database, Server, Activity, Workflow, ExternalLink,
  Layers3, Terminal, Cpu, ShieldCheck, Globe2
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'VALO Community',
    type: 'COMMUNITY PLATFORM',
    status: 'Live project',
    description: 'A home for the VALORANT community — bringing live streamer discovery, creator profiles, subscriptions and community conversations into one place.',
    contribution: 'Product design · Frontend · Platform integration',
    stack: ['React', 'Vite', 'Supabase', 'YouTube API', 'Kick'],
    href: 'https://github.com/Parthiv-Binish/valo-community',
    live: 'https://letsbuildvalocommunity.vercel.app/',
    mark: 'VC'
  },
  {
    number: '02',
    name: 'NetPulse',
    type: 'NETWORK OBSERVABILITY',
    status: 'In development',
    description: 'A network availability monitor designed for real environments — from public endpoints to private LAN devices, with location-aware organisation and lightweight agents.',
    contribution: 'System design · Web application · Monitoring workflows',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Python', 'ICMP'],
    href: 'https://github.com/Parthiv-Binish/NetPulse',
    mark: 'NP'
  },
  {
    number: '03',
    name: 'GreenGrid Solar',
    type: 'CLIENT PLATFORM · CASE STUDY',
    status: 'Design & implementation',
    description: 'A connected operations concept for a residential solar business, mapping the journey from enquiry and site visit through installation, service and customer follow-up.',
    contribution: 'Workflow analysis · Product architecture · Application design',
    stack: ['React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'Redis'],
    href: 'https://github.com/Parthiv-Binish/Kerala-Solar',
    live: 'https://kerala-solar-showcase.vercel.app/',
    mark: 'GG'
  }
];

const engineering = [
  'JavaScript', 'Python', 'React', 'Vite', 'Node.js', 'FastAPI',
  'NestJS', 'Django', 'REST APIs', 'HTML & CSS'
];
const dataSystems = [
  'PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Redis',
  'Linux', 'Git', 'Vercel', 'Render'
];
const operations = [
  'Cisco DNA Center', 'Cisco vManage', 'ThousandEyes', 'Datadog',
  'ServiceNow', 'Nagios', 'Infoblox', 'Vertiv SiteScan', 'EcoStruxure'
];

function ExternalLinkText({ href, children }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={15} strokeWidth={1.7} /></a>;
}

function ProjectRow({ project }) {
  return (
    <article className="project-row">
      <div className="project-index"><span>{project.number}</span><span className="project-mark">{project.mark}</span></div>
      <div className="project-main">
        <div className="project-meta"><span>{project.type}</span><span className="project-status">{project.status}</span></div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-contribution">{project.contribution}</p>
        <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="project-links">
        <ExternalLinkText href={project.href}>Repository</ExternalLinkText>
        {project.live && <ExternalLinkText href={project.live}>Live site</ExternalLinkText>}
      </div>
    </article>
  );
}

function StackGroup({ icon: Icon, title, items, note }) {
  return (
    <div className="stack-group">
      <div className="stack-heading"><Icon size={18} strokeWidth={1.6} /><h3>{title}</h3></div>
      <p className="stack-note">{note}</p>
      <div className="stack-items">{items.map(item => <span key={item}>{item}</span>)}</div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const year = new Date().getFullYear();

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Parthiv Binish home">
          <span className="wordmark-symbol">PB</span>
          <span>Parthiv Binish<small>PERSONAL PORTFOLIO</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#profile" onClick={closeMenu}>Profile</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={14}/></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-topline"><span>INDEPENDENT BUILDER / IT PROFESSIONAL</span><span>INDIA · 2026</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot"></span> NETWORK OPERATIONS & SOFTWARE</p>
              <h1>Thoughtful systems.<br/><em>Practical software.</em></h1>
              <p className="hero-intro">I’m Parthiv — an IT professional working across enterprise network operations and software development. I like understanding how things work, finding what can be better, and building solutions that make a measurable difference.</p>
              <div className="hero-actions">
                <a className="button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a>
                <ExternalLinkText href="https://www.linkedin.com/in/parthiv-binish/">Connect on LinkedIn</ExternalLinkText>
              </div>
            </div>
            <aside className="hero-aside">
              <div className="aside-rule"></div>
              <span className="aside-label">CURRENT PRACTICE</span>
              <div className="practice-item"><span>01</span><div><strong>Observe</strong><small>Monitoring & operational awareness</small></div></div>
              <div className="practice-item"><span>02</span><div><strong>Understand</strong><small>Incident analysis & system workflows</small></div></div>
              <div className="practice-item"><span>03</span><div><strong>Build</strong><small>Useful software & connected tools</small></div></div>
              <div className="aside-foot"><span>APPROACH</span><strong>Clarity before complexity.</strong></div>
            </aside>
          </div>
          <div className="hero-bottomline"><span>01 — INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
        </section>

        <section className="section profile-section" id="profile">
          <div className="section-rail"><span>01 / PROFILE</span><span>BACKGROUND</span></div>
          <div className="section-content profile-content">
            <p className="section-kicker">A little about how I work</p>
            <h2>Technology should make complex things <em>easier to operate.</em></h2>
            <div className="profile-columns">
              <p>I work in Network Operations at Tata Consultancy Services, supporting an enterprise environment for the TMNA project. My day-to-day work centres on monitoring, incident triage, troubleshooting coordination and communication with site teams and service providers.</p>
              <p>Outside operations, I build applications and explore product ideas — from frontend experiences and backend APIs to databases, integrations and end-to-end workflows. I value clear architecture, dependable behaviour and interfaces people can use without friction.</p>
            </div>
            <div className="principles">
              <div><span>01</span><strong>Understand the real problem</strong></div>
              <div><span>02</span><strong>Keep the system maintainable</strong></div>
              <div><span>03</span><strong>Make the experience usable</strong></div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-rail"><span>02 / EXPERIENCE</span><span>PROFESSIONAL</span></div>
          <div className="section-content">
            <p className="section-kicker">Where I work</p>
            <div className="experience-entry">
              <div className="experience-date">AUG 2025 — PRESENT</div>
              <div className="experience-detail">
                <div className="experience-company"><span className="company-monogram">T</span><div><h3>Tata Consultancy Services</h3><p>Infrastructure Support Engineer · Network Operations</p></div></div>
                <p className="experience-summary">Supporting enterprise network operations for the TMNA environment — monitoring network health, reviewing alerts, triaging incidents and coordinating with site teams, ISPs and vendors through investigation and service restoration.</p>
                <div className="responsibility-list">
                  <span>Network & infrastructure monitoring</span>
                  <span>Incident triage and escalation</span>
                  <span>Connectivity troubleshooting coordination</span>
                  <span>Operational reporting and stakeholder updates</span>
                </div>
              </div>
            </div>
            <div className="experience-note"><Activity size={17}/><p>Operations experience grounded in live enterprise environments, process discipline and cross-team coordination.</p></div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-rail"><span>03 / SELECTED WORK</span><span>PROJECTS & CASE STUDIES</span></div>
          <div className="section-content">
            <div className="work-heading"><div><p className="section-kicker">A selection of things I’ve worked on</p><h2>Built around <em>real use.</em></h2></div><span className="work-count">03 / PROJECTS</span></div>
            <div className="project-list">{projects.map(project => <ProjectRow key={project.number} project={project}/>)}</div>
            <div className="more-work"><span>More experiments and source code</span><ExternalLinkText href="https://github.com/Parthiv-Binish">Browse GitHub <ArrowRight size={14}/></ExternalLinkText></div>
          </div>
        </section>

        <section className="section stack-section" id="stack">
          <div className="section-rail"><span>04 / TECHNICAL STACK</span><span>TOOLS & TECHNOLOGIES</span></div>
          <div className="section-content">
            <p className="section-kicker">Tools I use and work with</p>
            <h2>Different layers.<br/><em>One connected picture.</em></h2>
            <div className="stack-grid">
              <StackGroup icon={Code2} title="Software engineering" note="Languages, interfaces and application development." items={engineering}/>
              <StackGroup icon={Database} title="Data & platforms" note="Persistence, developer tooling and deployment." items={dataSystems}/>
              <StackGroup icon={Network} title="Infrastructure & operations" note="Monitoring, network management and service workflows." items={operations}/>
            </div>
            <div className="workflow-strip"><div className="workflow-icon"><Workflow size={19}/></div><div><span>BUILD & DELIVERY WORKFLOW</span><p>GitHub · Claude · VS Code · Vercel · Render</p></div><small>AI-assisted development is a tool in the workflow — not the product.</small></div>
          </div>
        </section>

        <section className="section education-section">
          <div className="section-rail"><span>05 / EDUCATION</span><span>FOUNDATION</span></div>
          <div className="section-content education-grid">
            <div><p className="section-kicker">Academic background</p><h2>Built on a foundation in <em>computing.</em></h2></div>
            <div className="education-detail"><span>2022 — 2025</span><h3>Bachelor of Computer Applications</h3><p>St. Joseph’s Academy of Higher Education & Research</p><p>Mahatma Gandhi University</p><div className="certification"><ShieldCheck size={16}/><span>CCSA · Cyber Security Analytics</span></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-topline"><span>06 / CONTACT</span><span>OPEN TO MEANINGFUL WORK</span></div>
          <div className="contact-main"><p className="section-kicker">Have something worth building?</p><h2>Let’s make it <em>work better.</em></h2><p className="contact-copy">For professional opportunities, technical conversations or thoughtful collaborations, feel free to reach out.</p><div className="contact-links"><ExternalLinkText href="https://www.linkedin.com/in/parthiv-binish/">LinkedIn</ExternalLinkText><ExternalLinkText href="https://github.com/Parthiv-Binish">GitHub</ExternalLinkText></div></div>
          <footer className="site-footer"><a className="footer-brand" href="#top">PB <span>Parthiv Binish</span></a><span>NETWORK OPERATIONS · SOFTWARE DEVELOPMENT</span><span>© {year} PARTHIV BINISH</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
        </section>
      </main>
    </div>
  );
}
