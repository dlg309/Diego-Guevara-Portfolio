import './workspace.css';
import { useEffect, useRef, useState } from 'react';
import config from './content/workspace.json';
import pages from './content/project-pages.json';
import projects from './content/projects.json';
import studies from './content/case-studies.json';
import { siteHref } from './ProjectMedia';

function initialProject() {
  const requested = new URLSearchParams(window.location.search).get('project');
  return pages.some(item => item.slug === requested) ? requested : pages[0].slug;
}

export default function WorkHub() {
  const [selected, setSelected] = useState(initialProject);
  const heading = useRef(null);
  const entry = pages.find(item => item.slug === selected);
  const project = projects.find(item => item.id === entry.projectId) || entry;
  const study = studies[selected];
  useEffect(() => {
    const onPopState = () => setSelected(initialProject());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const select = slug => {
    setSelected(slug);
    const url = new URL(window.location.href);
    url.searchParams.set('project', slug);
    url.hash = '';
    window.history.pushState({}, '', url);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };
  return <div className="work-reference">
    <header className="workspace-hero"><div className="workspace-width">
      <span className="workspace-wire" aria-hidden="true"><svg viewBox="0 0 64 64" width="58" height="58" fill="none" stroke="currentColor" strokeWidth="1"><path d="M32 5 55 18v28L32 59 9 46V18ZM9 18l23 14 23-14M32 32v27M32 5v15L20 27v14l12 7 12-7V27L32 20M20 27l12 7 12-7M32 34v14"/><circle cx="32" cy="5" r="3"/><circle cx="55" cy="18" r="3"/><circle cx="55" cy="46" r="3"/><circle cx="32" cy="59" r="3"/><circle cx="9" cy="46" r="3"/><circle cx="9" cy="18" r="3"/></svg></span>
      <div><h1>Projects with Purpose</h1><p>Choose a project for a quick summary, then open its case study for the full process and evidence.</p></div>
    </div></header>
    <div className="workspace-width">
      <section className="workspace-switcher" aria-label="Explore projects"><p className="workspace-label">Explore Projects</p>
        <div className="workspace-tabs">{pages.map(item => <button key={item.slug} type="button" aria-pressed={selected === item.slug} onClick={() => select(item.slug)}>
          <span className="workspace-tab-icon" aria-hidden="true">{config.projects.find(icon => icon.slug === item.slug)?.icon || '◇'}</span>
          <span><strong>{item.label}</strong><small>{studies[item.slug].capability}</small></span>
        </button>)}</div>
      </section>
      <article className="workspace-card workspace-preview" aria-labelledby="workspace-project-title">
        <p className="workspace-label">{study.capability}</p>
        <h2 id="workspace-project-title" ref={heading} tabIndex={-1}>{entry.label}</h2>
        <p>{project.summary}</p>
        <dl className="workspace-preview__facts">
          <div><dt>My role</dt><dd>{study.quick.did}</dd></div>
          <div><dt>Result / status</dt><dd>{study.quick.result}</dd></div>
          <div><dt>Proof</dt><dd>{study.quick.proof.length ? study.quick.proof.slice(0, 1).map(link =>
            link.url.startsWith('#') ? <a key={link.url} href={siteHref(`work/${selected}/`) + link.url}>{link.label} ↗</a> : <a key={link.url} href={link.url}>{link.label} ↗</a>
          ) : study.quick.proofNote}</dd></div>
        </dl>
        <a className="workspace-preview__cta" href={siteHref(`work/${selected}/`)}>Read the full case study ↗</a>
      </article>
    </div>
  </div>;
}
