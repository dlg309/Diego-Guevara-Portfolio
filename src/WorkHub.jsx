import './workspace.css';
import { useEffect, useRef, useState } from 'react';
import config from './content/workspace.json';
import pages from './content/project-pages.json';
import projects from './content/projects.json';
import studies from './content/case-studies.json';
import engineering from './content/engineering.json';
import { ProjectImage, ProjectVideo, siteHref } from './ProjectMedia';
import PageHero from './PageHero';

// Work page reading order. Other pages keep the shared project-pages.json order.
const workOrder = ['echo-mountain', 'zipheatmap', 'registration-reconciliation', 'pledge-reminders', 'customer-studio', 'echo-mountain-v1', 'alpfa-points', 'tempo-ai', 'rps', 'personal-portfolio'];
const FEATURED_SLUG = 'echo-mountain';
const workPages = workOrder.map(slug => pages.find(item => item.slug === slug)).filter(Boolean);

function initialProject() {
  const requested = new URLSearchParams(window.location.search).get('project');
  return pages.some(item => item.slug === requested) ? requested : FEATURED_SLUG;
}

function ProjectSwitcher({ selected, onSelect }) {
  return <section className="workspace-switcher" aria-label="Explore projects"><p className="workspace-label">Explore Projects</p><div className="workspace-tabs">{workPages.map(entry => <button key={entry.slug} type="button" aria-pressed={selected === entry.slug} onClick={() => onSelect(entry.slug)}><span className="workspace-tab-icon" aria-hidden="true">{config.projects.find(item => item.slug === entry.slug)?.icon || '◇'}</span><span><strong>{entry.label}</strong><small>{studies[entry.slug].capability}</small></span>{selected === entry.slug && <span className="workspace-active">{entry.slug === FEATURED_SLUG ? 'ACTIVE • FEATURED' : 'ACTIVE'}</span>}</button>)}</div></section>;
}

function TableOfContentsSidebar({ active }) {
  return <nav className="workspace-toc" aria-label="On this page"><p className="workspace-label">◎ ON THIS PAGE</p><ul>{config.sections.map(item => <li key={item.id}><a href={'#' + item.id} aria-current={active === item.id ? 'location' : undefined}><span aria-hidden="true" />{item.label}</a></li>)}</ul></nav>;
}

function ArchitectureDiagram({ steps }) {
  const [selected, setSelected] = useState(0);
  return <figure className="workspace-diagram"><figcaption>SYSTEM ARCHITECTURE / DOCUMENTED FLOW</figcaption><ol>{steps.map((step, index) => <li key={step}><button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}><span>{String(index + 1).padStart(2, '0')}</span>{step}</button>{index < steps.length - 1 && <span className="workspace-connector" aria-hidden="true">↓</span>}</li>)}</ol><p aria-live="polite">{steps[selected]}</p></figure>;
}

function AtAGlanceHeader({ project, study }) {
  return <section id="glance" className="workspace-glance"><div><h3>At a Glance Info</h3><dl>{[['My role',project.role],['Timeline',project.timeline || 'No separate timeline published'],['Scope',project.scope],['Primary capability',study.capability],['Tech Stack',(project.tags || []).join(' · ') || 'See documented approach below'],['Impact',study.results]].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></div></section>;
}

function MetricCardRow({ slug }) {
  const metrics = config.projects.find(project => project.slug === slug)?.metrics || [];
  if (!metrics.length) return null;
  return <div className="workspace-metrics">{metrics.map(([value,label,note]) => <article key={label}><strong>{value}</strong><span>{label}</span><small>{note}</small></article>)}</div>;
}

function EvidenceLinks({ project, note }) {
  const links = [...new Map([...(project.links || []),...(project.sections || []).flatMap(section => section.links || [])].map(link => [link.url,link])).values()];
  return links.length ? <ul className="workspace-evidence">{links.map(link => <li key={link.url}><a href={link.url}>{link.label} ↗</a></li>)}</ul> : note ? <p>{note}</p> : null;
}

function CaseStudyBody({ slug, project, study }) {
  const details = engineering[slug];
  const values = {
    role: project.role,
    problem: study.problem,
    solution: study.solution,
    development: study.development,
    results: study.results,
    context: project.scope,
    contribution: study.attribution.diego,
    built: study.overview,
    checks: study.measurement,
    limitations: details.evidenceNote
  };
  return <div className="workspace-sections">{config.sections.slice(1).map((section,index) => <section id={section.id} key={section.id} className={'workspace-section workspace-section--' + section.id}><h3><span>{String(index + 1).padStart(2,'0')}.</span> {section.id === 'problem' ? 'The Problem' : section.id === 'solution' ? 'The Solution' : section.label}</h3>{values[section.id] && <p>{values[section.id]}</p>}
    {section.id === 'solution' && <ul className="workspace-bullets">{study.architecture.map(step => <li key={step}>{step}</li>)}</ul>}
    {section.id === 'architecture' && <><ArchitectureDiagram key={slug} steps={study.architecture} />{details.architectureNote && <p>{details.architectureNote}</p>}</>}
    {section.id === 'development' && <details><summary>Technical decisions and attribution</summary><dl>{Object.entries(details.decision).filter(([,value]) => value).map(([key,value]) => <div key={key}><dt>{({problem:'Problem encountered',investigation:'Investigation and research',alternatives:'Alternatives considered',implementation:'Implementation decision',verification:'Verification and results',lesson:'Lessons learned'})[key]}</dt><dd>{value}</dd></div>)}{Object.entries(study.attribution).filter(([,value]) => value).map(([key,value]) => <div key={key}><dt>{({diego:'Diego',teammates:'Teammates',ai:'AI assistance',thirdParty:'Third-party components'})[key]}</dt><dd>{value}</dd></div>)}</dl></details>}
    {section.id === 'results' && <MetricCardRow slug={slug} />}
    {section.id === 'evidence' && <EvidenceLinks project={project} note={study.quick.proofNote} />}
    {section.id === 'built' && project.image && <div className="workspace-media">{project.demoVideo?.src && <figure><ProjectVideo project={project} /><figcaption>{project.demoVideo.caption}</figcaption></figure>}{[project.image,...(project.gallery || [])].map(image => <figure key={image.src}><ProjectImage image={image} /><figcaption>{image.caption}</figcaption></figure>)}</div>}
    {section.id === 'checks' && <EvidenceLinks project={project} />}
  </section>)}</div>;
}

export default function WorkHub() {
  const [selected,setSelected] = useState(initialProject);
  const [active,setActive] = useState('glance');
  const content = useRef(null);
  const entry = pages.find(item => item.slug === selected);
  const project = projects.find(item => item.id === entry.projectId) || entry;
  const study = studies[selected];
  useEffect(() => {
    const pop = () => setSelected(initialProject());
    window.addEventListener('popstate',pop);
    return () => window.removeEventListener('popstate',pop);
  },[]);
  useEffect(() => {
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const threshold = parseFloat(getComputedStyle(document.getElementById('glance')).scrollMarginTop) + 8;
        const visible = config.sections.map(item => ({ ...item, top: document.getElementById(item.id)?.getBoundingClientRect().top })).filter(item => item.top <= threshold);
        const rowTop = Math.max(...visible.map(item => item.top));
        const row = visible.filter(item => Math.abs(item.top - rowTop) < 2);
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        const current = atBottom ? config.sections.at(-1) : (row.find(item => item.id === window.location.hash.slice(1)) || row[0]);
        setActive(current?.id || 'glance');
      });
    };
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    window.addEventListener('hashchange',update);
    update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll',update); window.removeEventListener('resize',update); window.removeEventListener('hashchange',update); };
  },[selected]);
  const select = slug => {
    setSelected(slug); setActive('glance');
    const url = new URL(window.location.href); url.searchParams.set('project',slug); url.hash = '';
    window.history.pushState({},'',url);
    requestAnimationFrame(() => { content.current?.scrollIntoView({block:'start'}); content.current?.querySelector('h2')?.focus({preventScroll:true}); });
  };
  return <div className="work-reference"><PageHero icon="work" title="Projects with Purpose" description="Engineering practical solutions through research, implementation, and verified evidence." /><div className="workspace-width"><ProjectSwitcher selected={selected} onSelect={select} /><div className="workspace-layout"><TableOfContentsSidebar active={active} /><article className="workspace-card" ref={content}><header className="workspace-project-heading"><p className="workspace-label">{study.capability}</p><h2 tabIndex={-1}>{entry.label}</h2><p>{project.summary}</p><p className="workspace-project-links"><a href={siteHref('work/' + selected + '/')}>Open dedicated case study ↗</a>{project.demoUrl && <a href={project.demoUrl}>Try the live demo ↗</a>}</p></header>{project.image && <figure className="workspace-project-preview">{project.demoVideo?.src ? <ProjectVideo project={project} /> : <ProjectImage image={project.image} sizes="(max-width: 1000px) 100vw, 840px" />}<figcaption>{project.demoVideo?.src ? project.demoVideo.caption : project.image.caption}</figcaption></figure>}<AtAGlanceHeader project={project} study={study} /><CaseStudyBody slug={selected} project={project} study={study} /></article></div></div></div>;
}
