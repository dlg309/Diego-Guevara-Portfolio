import pages from './content/project-pages.json';
import projects from './content/projects.json';
import studies from './content/case-studies.json';
import site from './content/site.json';
import ProjectNavigation from './ProjectNavigation';
import { ProjectImage, siteHref } from './ProjectMedia';

export default function WorkHub() {
  const featured = pages.find(entry => entry.projectId === site.flagshipProjectId) || pages[0];
  const project = projects.find(item => item.id === featured.projectId) || featured;
  return <section className="section wrap work-hub" aria-labelledby="work-title">
    <header className="project-page__heading"><p className="eyebrow">Selected work</p><h1 id="work-title">Projects with a purpose.</h1><p>Explore the problem, my contribution, the engineering process, and the evidence behind each project.</p></header>
    <div className="project-page__layout">
      <aside className="project-page__rail" aria-label="Project navigation"><ProjectNavigation /></aside>
      <div className="project-page__content">
        <article className="work-hub__featured">
          <div><p className="eyebrow">Featured case study</p><h2>{featured.label}</h2><p>{project.summary}</p><p className="work-hub__status">{project.status}</p><a className="button button--primary" href={siteHref(`work/${featured.slug}/`)}>Read the case study</a></div>
          {project.image && <ProjectImage image={project.image} eager />}
        </article>
        <div className="work-hub__grid">{pages.slice(0, 6).filter(entry => entry.slug !== featured.slug).map(entry => {
          const item = projects.find(project => project.id === entry.projectId) || entry;
          return <article className="work-hub__card" key={entry.slug}><p className="eyebrow">{studies[entry.slug].capability}</p><h2><a href={siteHref(`work/${entry.slug}/`)}>{entry.label}</a></h2><p>{item.summary}</p>{item.status && <p className="work-hub__status">{item.status}</p>}<a className="text-link" href={siteHref(`work/${entry.slug}/`)}>Explore case study<span className="sr-only">: {entry.label}</span></a></article>;
        })}</div>
        <section className="work-hub__earlier" aria-labelledby="earlier-work-title"><h2 id="earlier-work-title">Earlier work & coursework</h2><ul>{pages.slice(6).map(entry => <li key={entry.slug}><a href={siteHref(`work/${entry.slug}/`)}>{entry.label}</a></li>)}</ul></section>
      </div>
    </div>
  </section>;
}
