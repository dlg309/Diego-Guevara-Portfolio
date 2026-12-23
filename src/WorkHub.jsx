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

function MetricCardRow({ slug }) {
  const metrics = config.projects.find(project => project.slug === slug)?.metrics || [];
  if (!metrics.length) return null;
  return <div className="workspace-metrics">{metrics.map(([value,label,note]) => <article key={label}><strong>{value}</strong><span>{label}</span><small>{note}</small></article>)}</div>;
}

function EvidenceLinks({ project, note }) {
  const links = [...new Map([...(project.links || []),...(project.sections || []).flatMap(section => section.links || [])].map(link => [link.url,link])).values()];
  return links.length ? <ul className="workspace-evidence">{links.map(link => <li key={link.url}><a href={link.url}>{link.label} ↗</a></li>)}</ul> : note ? <p>{note}</p> : null;
}

// Rows without a value are left out.
function DetailList({ rows }) {
  return <dl className="workspace-details">{rows.filter(([,value]) => value).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

// The preview above the sections already shows the video or the lead screenshot.
function ProjectGallery({ project }) {
  const images = [...(project.demoVideo?.src ? [project.image] : []), ...(project.gallery || [])].filter(Boolean);
  if (!images.length) return null;
  return <div className="workspace-media">{images.map(image => <figure key={image.src}><ProjectImage image={image} /><figcaption>{image.caption}</figcaption></figure>)}</div>;
}

function CaseStudyBody({ slug, project, study }) {
  const details = engineering[slug];
  const { decision } = details;
  const content = {
    glance: <DetailList rows={[['My role',project.role],['Result',study.quick.result],['Scope',project.scope],['Timeline',project.timeline],['Capability',study.capability],['Tech stack',(project.tags || []).join(' · ')]]} />,
    problem: <><p>{study.problem}</p><p>{study.overview}</p></>,
    contribution: <><p>{study.attribution.diego}</p><DetailList rows={[['Teammates',study.attribution.teammates],['AI assistance',study.attribution.ai],['Third-party components',study.attribution.thirdParty]]} /></>,
    solution: <><p>{study.solution}</p><ArchitectureDiagram key={slug} steps={study.architecture} />{details.architectureNote && <p>{details.architectureNote}</p>}<ProjectGallery project={project} /></>,
    development: <><p>{study.development}</p><details><summary>Technical decisions</summary><DetailList rows={[['Problem encountered',decision.problem],['Investigation and research',decision.investigation],['Alternatives considered',decision.alternatives],['Implementation decision',decision.implementation],['Verification and results',decision.verification]]} /></details></>,
    results: <><p>{study.results}</p><MetricCardRow slug={slug} /><p>{study.measurement}</p><EvidenceLinks project={project} note={study.quick.proofNote} /></>,
    limitations: <><p>{details.evidenceNote}</p><DetailList rows={[['Lesson learned',decision.lesson]]} /></>,
  };
  return <div className="workspace-sections">{config.sections.map((section,index) => <section id={section.id} key={section.id} className={'workspace-section workspace-section--' + section.id}><h3><span>{index + 1}.</span> {section.label}</h3>{content[section.id]}</section>)}</div>;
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
        // Near the page end a chosen section cannot reach the top, so trust the link while its section is on screen.
        const linked = config.sections.find(item => item.id === window.location.hash.slice(1));
        const linkedTop = linked && document.getElementById(linked.id)?.getBoundingClientRect().top;
        const linkedVisible = linkedTop >= 0 && linkedTop < window.innerHeight;
        const current = atBottom ? (linkedVisible ? linked : config.sections.at(-1)) : (row.find(item => item.id === linked?.id) || row[0]);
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
  return <div className="work-reference"><PageHero icon="work" title="Projects with Purpose" description="Engineering practical solutions through research, implementation, and verified evidence." /><div className="workspace-width"><ProjectSwitcher selected={selected} onSelect={select} /><div className="workspace-layout"><TableOfContentsSidebar active={active} /><article className="workspace-card" ref={content}><header className="workspace-project-heading"><p className="workspace-label">{study.capability}</p><h2 tabIndex={-1}>{entry.label}</h2><p>{project.summary}</p><p className="workspace-project-links"><a href={siteHref('work/' + selected + '/')}>Open dedicated case study ↗</a>{project.demoUrl && <a href={project.demoUrl}>Try the live demo ↗</a>}</p></header>{project.image && <figure className="workspace-project-preview">{project.demoVideo?.src ? <ProjectVideo project={project} /> : <ProjectImage image={project.image} sizes="(max-width: 1000px) 100vw, 840px" />}<figcaption>{project.demoVideo?.src ? project.demoVideo.caption : project.image.caption}</figcaption></figure>}<CaseStudyBody slug={selected} project={project} study={study} /></article></div></div></div>;
}
