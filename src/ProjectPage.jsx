import projects from './content/projects.json';
import pages from './content/project-pages.json';
import caseStudies from './content/case-studies.json';
import engineering from './content/engineering.json';
import { ProjectImage, ProjectVideo, TextLink, assetHref, siteHref } from './ProjectMedia';
import ProjectNavigation from './ProjectNavigation';

const sections = ['Overview', 'Problem', 'Solution', 'Architecture', 'Development', 'Results', 'Evidence'];

const decisionFields = [['problem', 'Problem encountered'], ['investigation', 'Investigation and research'], ['alternatives', 'Alternatives considered'], ['implementation', 'Implementation decision'], ['verification', 'Verification and results'], ['lesson', 'Lessons learned']];

function SourceNotes({ study, project, section }) {
  const notes = (study.sourceSections?.[section] || []).map(index => project.sections?.[index]).filter(Boolean);
  return notes.map(note => <div className="case-source-note" key={note.title}><h3>{note.title}</h3><p>{note.text}</p></div>);
}

function CaseStudy({ study, project, details }) {
  const evidenceLinks = [...(project.links || []), ...(project.sections || []).flatMap(section => section.links || [])];
  const links = [...new Map(evidenceLinks.map(link => [link.url, link])).values()];
  return <>
    <section id="overview" className="case-study-section"><h2>Overview</h2><p>{study.overview}</p><dl className="project-proof"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Primary capability</dt><dd>{study.capability}</dd></div><div><dt>Context</dt><dd>{project.scope}</dd></div>{project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}</dl></section>
    <section id="problem" className="case-study-section"><h2>Problem</h2><p>{study.problem}</p><SourceNotes study={study} project={project} section="problem" /></section>
    <section id="solution" className="case-study-section"><h2>Solution</h2><p>{study.solution}</p><SourceNotes study={study} project={project} section="solution" /></section>
    <section id="architecture" className="case-study-section"><h2>Architecture</h2><ol className="case-flow" aria-label="System data flow">{study.architecture.map(step => <li key={step}>{step}</li>)}</ol>{details.architectureNote && <p className="case-placeholder">{details.architectureNote}</p>}</section>
    <section id="development" className="case-study-section"><h2>Development</h2><p>{study.development}</p><SourceNotes study={study} project={project} section="development" /><h3>Technical decision and challenge</h3><dl className="case-attribution case-decision">{decisionFields.filter(([key]) => details.decision[key]).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{details.decision[key]}</dd></div>)}</dl><h3>Contributions and components</h3><dl className="case-attribution">{[['Diego implemented or directed', study.attribution.diego], ['Teammates', study.attribution.teammates], ['AI assistance', study.attribution.ai], ['Third-party components', study.attribution.thirdParty]].filter(([, detail]) => detail).map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl></section>
    <section id="results" className="case-study-section"><h2>Results</h2><p>{study.results}</p><SourceNotes study={study} project={project} section="results" /><p className="case-measurement"><strong>Measurement and limits:</strong> {study.measurement}</p></section>
    <section id="evidence" className="case-study-section"><h2>Evidence</h2>{links.length ? <><p>Source code, specifications, progress notes, and checks:</p><div className="case-links">{links.map(link => <TextLink key={link.url} href={link.url}>{link.label}</TextLink>)}</div></> : study.quick.proofNote && <p>{study.quick.proofNote}</p>}<p className="case-placeholder">{details.evidenceNote}</p>
      <div className="case-media-groups">{study.media.map(group => {
        const source = group.projectId && projects.find(item => item.id === group.projectId);
        const images = source ? [...(!source.thumbnailOnly ? [source.image] : []), ...(source.gallery || [])].filter(Boolean).filter(image => !group.contains || image.src.includes(group.contains)) : [];
        // A group with neither media nor a public note has nothing to show yet.
        if (!images.length && !source?.demoVideo?.src && !group.note) return null;
        return <section key={group.label}><h3>{group.label}</h3>{group.mediaType === 'video' ? <div className="case-media-grid"><figure>{source?.demoVideo?.src ? <ProjectVideo project={source} /> : source?.image ? <ProjectImage image={source.image} /> : <p className="case-placeholder">{group.note}</p>}<figcaption>{source?.demoVideo?.src ? source.demoVideo.caption : source?.image?.caption}</figcaption></figure></div> : images.length ? <div className="case-media-grid">{images.map(image => <figure key={image.src}><a href={assetHref(image.src)}><ProjectImage image={image} /></a><figcaption>{image.caption}</figcaption></figure>)}</div> : <p className="case-placeholder">{group.note}</p>}</section>;
      })}</div>
    </section>
  </>;
}

export default function ProjectPage({ slug }) {
  const entry = pages.find(item => item.slug === slug);
  const project = entry?.projectId ? projects.find(item => item.id === entry.projectId) : entry;
  const study = caseStudies[slug];
  if (!entry || !project || !study) return <section className="section wrap"><h1>Project unavailable</h1><a href={siteHref('work/')}>View all work</a></section>;
  return <section className="section wrap project-page" aria-labelledby="project-page-title">
    <div className="project-page__heading"><p className="eyebrow">Selected work / {entry.label}</p><h1 id="project-page-title">{entry.label}</h1><p>{project.summary}</p><dl className="project-proof" aria-label="Project summary"><div><dt>I did</dt><dd>{study.quick.did}</dd></div><div><dt>Result</dt><dd>{study.quick.result}</dd></div><div><dt>Proof</dt><dd>{study.quick.proof.length ? study.quick.proof.map(link => <div key={link.url}><TextLink href={link.url}>{link.label}</TextLink></div>) : study.quick.proofNote}</dd></div></dl>{project.demoUrl && <div className="project-page__demo"><TextLink href={project.demoUrl}>Try the live demo</TextLink></div>}</div>
    <div className="project-page__layout">
      <aside className="project-page__rail" aria-label="Project and section navigation">
        <ProjectNavigation slug={slug} />
        <div className="project-page__nav"><nav className="case-section-nav" aria-label="On this page"><p>On this page</p><ul>{sections.map(section => <li key={section}><a href={`#${section.toLowerCase()}`}>{section}</a></li>)}</ul></nav></div>
      </aside>
      <article className="project-page__content"><CaseStudy study={study} project={project} details={engineering[slug]} /></article>
    </div>
  </section>;
}
