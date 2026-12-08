import { useState } from 'react';
import projects from './content/projects.json';
import pages from './content/project-pages.json';
import caseStudies from './content/case-studies.json';
import engineering from './content/engineering.json';
import { ProjectMedia, TextLink, assetHref, siteHref } from './ProjectMedia';

const sections = ['Overview', 'Problem', 'Solution', 'Architecture', 'Development', 'Results', 'Evidence'];

const decisionFields = [['problem', 'Problem encountered'], ['investigation', 'Investigation and research'], ['alternatives', 'Alternatives considered'], ['implementation', 'Implementation decision'], ['verification', 'Verification and results'], ['lesson', 'Lessons learned']];
const aiFields = [['delegated', 'Delegated task'], ['failure', 'Incomplete or incorrect output'], ['correction', 'Correction'], ['validation', 'Validation']];

function CaseStudy({ study, project, details }) {
  const evidenceLinks = [...(project.links || []), ...(project.sections || []).flatMap(section => section.links || [])];
  const links = [...new Map(evidenceLinks.map(link => [link.url, link])).values()];
  return <>
    <section id="overview" className="case-study-section"><h2>Overview</h2><p>{study.overview}</p><dl className="project-proof"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Primary capability</dt><dd>{study.capability}</dd></div><div><dt>Context</dt><dd>{project.scope}</dd></div></dl></section>
    <section id="problem" className="case-study-section"><h2>Problem</h2><p>{study.problem}</p></section>
    <section id="solution" className="case-study-section"><h2>Solution</h2><p>{study.solution}</p></section>
    <section id="architecture" className="case-study-section"><h2>Architecture</h2><ol className="case-flow" aria-label="System data flow">{study.architecture.map(step => <li key={step}>{step}</li>)}</ol>{details.architectureNote && <p className="case-placeholder">{details.architectureNote}</p>}</section>
    <section id="development" className="case-study-section"><h2>Development</h2><p>{study.development}</p><h3>Technical decision and challenge</h3><dl className="case-attribution case-decision">{decisionFields.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{details.decision[key]}</dd></div>)}</dl><h3>Contributions and components</h3><dl className="case-attribution">{[['Diego implemented or directed', study.attribution.diego], ['Teammates', study.attribution.teammates], ['AI assistance', study.attribution.ai], ['Third-party components', study.attribution.thirdParty]].map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl><h3>AI collaboration</h3><dl className="case-attribution">{aiFields.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{details.ai[key]}</dd></div>)}</dl></section>
    <section id="results" className="case-study-section"><h2>Results</h2><p>{study.results}</p><p className="case-measurement"><strong>Measurement and limits:</strong> {study.measurement}</p></section>
    <section id="evidence" className="case-study-section"><h2>Evidence</h2><p>Source repository, specifications, progress notes, and checks linked by the project record:</p>{links.length ? <div className="case-links">{links.map(link => <TextLink key={link.url} href={link.url}>{link.label}</TextLink>)}</div> : <p className="case-placeholder">TODO [EVIDENCE]: add a public or redacted method and evidence link.</p>}<p className="case-placeholder">{details.evidenceNote}</p>
      <div className="case-media-groups">{study.media.map(group => {
        const source = group.projectId && projects.find(item => item.id === group.projectId);
        const images = source ? [source.image, ...(source.gallery || [])].filter(Boolean).filter(image => !group.contains || image.src.includes(group.contains)) : [];
        return <section key={group.label}><h3>{group.label}</h3>{images.length ? <div className="case-media-grid">{images.map(image => <figure key={image.src}><a href={assetHref(image.src)}><img src={assetHref(image.src)} alt={image.alt} width={image.width} height={image.height} loading="lazy" /></a><figcaption>{image.caption}</figcaption></figure>)}</div> : <p className="case-placeholder">{group.note || 'TODO [MEDIA]: add a verified media asset.'}</p>}</section>;
      })}</div>
    </section>
  </>;
}

export default function ProjectPage({ slug }) {
  const entry = pages.find(item => item.slug === slug);
  const project = entry?.projectId ? projects.find(item => item.id === entry.projectId) : entry;
  const study = caseStudies[slug];
  const [selected, setSelected] = useState(slug);
  if (!entry || !project) return <section className="section wrap"><h1>Project unavailable</h1><a href={siteHref('work/')}>View all work</a></section>;
  const primaryPages = pages.slice(0, 6);
  const projectPath = item => siteHref(`work/${item.slug}/`);
  return <section className="section wrap project-page" aria-labelledby="project-page-title">
    <div className="project-page__heading"><p className="eyebrow">Selected work / {entry.label}</p><h1 id="project-page-title">{entry.label}</h1><p>{project.summary}</p></div>
    <div className="project-page__layout">
      <aside className="project-page__nav" aria-label="Project navigation">
        <label htmlFor="project-picker">Explore projects</label>
        <select id="project-picker" value={selected} onChange={event => { setSelected(event.target.value); window.location.href = projectPath(pages.find(item => item.slug === event.target.value)); }}>
          {pages.map(item => <option value={item.slug} key={item.slug}>{item.label}</option>)}
        </select>
        <nav aria-label="Other projects"><ul>{primaryPages.map(item => <li key={item.slug}><a href={projectPath(item)} aria-current={item.slug === slug ? 'page' : undefined}>{item.label}</a></li>)}</ul></nav>
        <a className="back-link" href={siteHref('work/')}>All projects</a>
        {study && <nav className="case-section-nav" aria-label="On this page"><p>On this page</p><ul>{sections.map(section => <li key={section}><a href={`#${section.toLowerCase()}`}>{section}</a></li>)}</ul></nav>}
      </aside>
      <article className="project-page__content">
        {study ? <CaseStudy study={study} project={project} details={engineering[slug]} /> : <>
        <p className="project-page__overview">{project.overview}</p>
        <dl className="project-proof"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Scope</dt><dd>{project.scope}</dd></div><div><dt>Contribution</dt><dd>{project.verifiedContribution}</dd></div></dl>
        {project.image && <ProjectMedia project={project} detail />}
        <div className="project-page__sections">{project.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p>{section.links?.map(link => <TextLink key={link.url} href={link.url}>{link.label}</TextLink>)}</section>)}</div>
        {project.links?.length > 0 && <div className="case-links">{project.links.map(link => <TextLink key={link.url} href={link.url}>{link.label}</TextLink>)}</div>}
        </>}
      </article>
    </div>
  </section>;
}
