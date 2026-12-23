import * as Accordion from '@radix-ui/react-accordion';
import pages from './content/project-pages.json';
import { siteHref } from './ProjectMedia';

// NJIT office work leads, Echo Mountain stays the visual showcase, and ALPFA stays a core project.
const coreCount = 7;

export default function ProjectNavigation({ slug = '' }) {
  const link = entry => <a href={siteHref(`work/${entry.slug}/`)} aria-current={slug === entry.slug ? 'page' : undefined}>{entry.label}</a>;
  return <div className="project-directory">
    <p className="eyebrow">Explore projects</p>
    <label htmlFor="project-picker">Choose a case study</label>
    <select id="project-picker" value={slug} onChange={event => { window.location.href = siteHref(`work/${event.target.value}/`); }}>
      <option value="" disabled>Choose a case study</option>
      {pages.map(entry => <option value={entry.slug} key={entry.slug}>{entry.label}</option>)}
    </select>
    <nav aria-label="Core projects"><ul>{pages.slice(0, coreCount).map(entry => <li key={entry.slug}>{link(entry)}</li>)}</ul></nav>
    <Accordion.Root type="single" collapsible className="project-directory__secondary" defaultValue={pages.slice(coreCount).some(entry => entry.slug === slug) ? 'secondary' : undefined}>
      <Accordion.Item value="secondary">
        <Accordion.Header asChild><h2><Accordion.Trigger>Earlier work & coursework<span aria-hidden="true"> +</span></Accordion.Trigger></h2></Accordion.Header>
        <Accordion.Content className="project-directory__content"><nav aria-label="Earlier work and coursework"><ul>{pages.slice(coreCount).map(entry => <li key={entry.slug}>{link(entry)}</li>)}</ul></nav></Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
    <a className="back-link" href={siteHref('work/')}>All projects</a>
  </div>;
}
