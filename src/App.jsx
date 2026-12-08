import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import * as Dialog from '@radix-ui/react-dialog';
import { Arrow, TextLink, ProjectMedia, assetHref, siteHref } from './ProjectMedia';
import ContactActions from './ContactActions';
import site from './content/site.json';
import projects from './content/projects.json';
import { setupScrollReveals } from './scrollReveals';
import SectionHeader from './SectionHeader';
import ProjectPage from './ProjectPage';
import projectPages from './content/project-pages.json';

let loadedCaseDetails;
let caseDetailsRequest;
const loadCaseDetails = () => caseDetailsRequest ??= import('./CaseDetails').then(module => {
  loadedCaseDetails = module.default;
  return module;
});
const CaseDetails = lazy(loadCaseDetails);
const ProjectLandscape = lazy(() => import('./ProjectLandscape'));

const navigationItems = [
  { label: 'Home', path: '', page: 'home' },
  { label: 'Work', path: 'work/', page: 'work' },
  { label: 'Experience', path: 'experience/', page: 'experience' },
  { label: 'Background', path: 'background/', page: 'background' },
  { label: 'Contact', path: 'contact/', page: 'contact' },
];

function SiteNavigation({ currentPage }) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <ul className="nav-list">
        {navigationItems.map(item => <li key={item.page}><a className="nav-link" href={siteHref(item.path)} aria-current={currentPage === item.page ? 'page' : undefined}>{item.label}</a></li>)}
      </ul>
    </nav>
  );
}

function MobileNavigation({ currentPage }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('navigation-open', open);
    return () => document.body.classList.remove('navigation-open');
  }, [open]);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="menu-toggle" aria-label="Open navigation menu">
        <span className="menu-icon" aria-hidden="true"><span /></span>
        <span className="menu-label">Menu</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        {/* CSS scroll locking preserves the modal focus trap without injected styles. */}
        {open && <div className="mobile-nav-overlay" aria-hidden="true" />}
        <Dialog.Content className="mobile-nav-panel">
          <div className="mobile-nav-heading">
            <Dialog.Title>Navigate</Dialog.Title>
            <Dialog.Close className="menu-close" aria-label="Close navigation"><span aria-hidden="true" /></Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Choose a page of the portfolio.</Dialog.Description>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigationItems.map(item => <a className="mobile-nav-link" key={item.page} href={siteHref(item.path)} aria-current={currentPage === item.page ? 'page' : undefined}>{item.label}<span aria-hidden="true">↗</span></a>)}
            <a className="mobile-nav-link" href={assetHref(site.resume)}>View résumé<span aria-hidden="true">↗</span></a>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ProjectCard({ project, eager = false, hidden = false }) {
  const panel = useRef(null);
  const detailPage = projectPages.find(item => item.projectId === project.id);
  return (
    <Accordion.Item asChild value={project.id}>
    <article id={project.id} className="project-card case-study" aria-labelledby={`card-${project.id}`} hidden={hidden}>
      <div className="project-card__intro">
        <div className="project-meta"><span>{project.number} / {project.kind}</span><span className="status">{project.status}</span></div>
        <h2 id={`card-${project.id}`}>{project.title}</h2>
        {detailPage && <a className="text-link" href={siteHref(`work/${detailPage.slug}/`)}>Read project details<Arrow /></a>}
        <p>{project.summary}</p>
        <p className="contribution"><strong>My contribution</strong>{project.cardContribution}</p>
        <div className="project-card__facts"><h3>At a glance</h3><ul>{project.cardFacts.map(fact => <li key={fact}>{fact}</li>)}</ul></div>
      </div>
      <ProjectMedia project={project} eager={eager} />
      <div className="project-card__footer">
        <Accordion.Header asChild><h3 className="case-heading"><Accordion.Trigger className="case-trigger" onClick={() => {
          if (panel.current?.dataset.state === 'open') panel.current.style.setProperty('--case-closing-height', `${panel.current.getBoundingClientRect().height}px`);
        }}><span>Contribution & evidence<span className="sr-only"> for {project.title}</span></span><span className="case-toggle" aria-hidden="true" /></Accordion.Trigger></h3></Accordion.Header>
        {project.demoUrl && <TextLink href={project.demoUrl}>Play {project.title}</TextLink>}
        <ul className="tags" aria-label={`Technologies and topics for ${project.title}`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      </div>
      <Accordion.Content className="case-panel" ref={panel}><MeasuredCaseBody project={project} /></Accordion.Content>
    </article>
    </Accordion.Item>
  );
}

function FeaturedCard({ project }) {
  const detailPage = projectPages.find(item => item.projectId === project.id);
  const destination = detailPage ? `work/${detailPage.slug}/` : `work/#${project.id}`;
  return (
    <article className="featured-card">
      <a className="featured-card__image" href={siteHref(destination)} aria-label={`Read ${project.title} case study`}>
        <img src={assetHref(project.image.src)} alt={project.image.alt} loading="lazy" width={project.image.width} height={project.image.height} />
      </a>
      <div className="featured-card__body">
        <p className="featured-card__kind">{project.kind}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label={`Technologies and topics for ${project.title}`}>{project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <a className="featured-card__link" href={siteHref(destination)}>Explore project<span className="sr-only">: {project.title}</span></a>
      </div>
    </article>
  );
}

function MeasuredCaseBody({ project }) {
  const content = useRef(null);
  // Keep the chosen component type stable when the sticky header rerenders.
  const [Details] = useState(() => loadedCaseDetails ?? CaseDetails);
  useLayoutEffect(() => {
    const body = content.current;
    const panel = body.parentElement;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previousHeight;
    let resizeAnimation;
    const measure = () => {
      const height = body.getBoundingClientRect().height;
      if (height === previousHeight) return;
      const fromHeight = panel.getBoundingClientRect().height;
      panel.style.setProperty('--case-content-height', `${height}px`);
      // Suspense and expanded galleries can change the natural height after
      // Radix has measured it. Retarget from the currently visible height.
      if (previousHeight !== undefined && panel.dataset.state === 'open' && !motion.matches) {
        resizeAnimation?.cancel();
        resizeAnimation = panel.animate(
          [{ height: `${fromHeight}px` }, { height: `${height}px` }],
          { duration: 480, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
        );
      }
      previousHeight = height;
    };
    const stopResizing = event => {
      if (event.target === panel && event.animationName === 'case-study-close') resizeAnimation?.cancel();
    };
    const onMotionChange = () => { if (motion.matches) resizeAnimation?.cancel(); };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    panel.addEventListener('animationstart', stopResizing);
    motion.addEventListener('change', onMotionChange);
    return () => {
      observer.disconnect();
      resizeAnimation?.cancel();
      panel.removeEventListener('animationstart', stopResizing);
      motion.removeEventListener('change', onMotionChange);
      panel.style.removeProperty('--case-content-height');
      panel.style.removeProperty('--case-closing-height');
    };
  }, []);
  return <div className="case-measure" ref={content}><Suspense fallback={<p role="status">Loading case study…</p>}><Details project={project} /></Suspense></div>;
}

function SkillGroups({ groups }) {
  return <div className="skill-groups" aria-label="Skills by area">{groups.map(group => <section className="skill-group" key={group.label}><h3>{group.label}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>;
}

function ExperienceTimeline({ items, selectedIndex, onSelect }) {
  const selected = items[selectedIndex];
  return <div className="experience-layout">
    <nav className="role-rail" aria-label="Experience roles">
      <ol>{items.map((item, index) => <li key={`${item.organization}-${item.title}`}>
        <button type="button" className="role-choice" aria-pressed={index === selectedIndex} aria-controls="role-detail" onClick={() => onSelect(index)}>
          <span className="role-choice__dates">{item.dates}</span>
          <span className="role-choice__title">{item.title}</span>
          <span className="role-choice__organization">{item.organization}</span>
        </button>
      </li>)}</ol>
    </nav>
    <article className="role-detail" id="role-detail" aria-label="Selected role details">
      <p className="eyebrow">Selected role</p>
      <h2 aria-live="polite">{selected.title}</h2>
      <p className="role-detail__meta">{selected.organization} · {selected.dates}</p>
      <p>{selected.summary}</p>
      {selected.metrics?.length > 0 && <dl className="role-metrics">{selected.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd><strong>{metric.value}</strong><span>{metric.detail}</span></dd></div>)}</dl>}
      {selected.deliverables?.length > 0 && <div className="role-deliverables"><h3>{selectedIndex === 0 ? 'Work and deliverables' : 'Responsibilities'}</h3><ul>{selected.deliverables.map(detail => <li key={detail}>{detail}</li>)}</ul></div>}
      {selected.links?.length > 0 && <div className="role-links">{selected.links.map(link => <TextLink key={link.url} href={link.url}>{link.label}</TextLink>)}</div>}
    </article>
  </div>;
}

function CredentialsAndInvolvement({ items }) {
  return <div className="experience-extras">{[
    ['credential', 'Credentials'],
    ['involvement', 'Involvement'],
  ].map(([category, title]) => <section className="credentials" key={category} aria-label={title}>
    <h2>{title}</h2>
    <div className="credentials-grid">{items.filter(item => item.category === category).map(item => <article className="credential" key={item.title}><div className="credential-top"><h3>{item.title}</h3><span>{item.status}</span></div><p className="credential-organization">{item.organization}</p><p>{item.description}</p>{item.url && <TextLink href={item.url}>{item.linkLabel}</TextLink>}</article>)}</div>
  </section>)}</div>;
}

function useCaseStudyAnchors(currentPage) {
  useEffect(() => {
    if (currentPage !== 'work') return;
    // Load the small details chunk before the visitor reaches the dropdowns,
    // keeping the first disclosure from animating a loading placeholder.
    const notes = document.getElementById('work');
    const preload = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadCaseDetails().catch(() => {});
        preload.disconnect();
      }
    }, { rootMargin: '600px' });
    if (notes) preload.observe(notes);
    const reveal = (hash, scroll = false) => {
      let id;
      try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target?.matches('.case-study')) return;
      const trigger = target.querySelector('.case-trigger');
      if (trigger?.getAttribute('aria-expanded') !== 'true') trigger?.click();
      if (scroll) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    };
    const onHashChange = () => reveal(window.location.hash, true);
    const onClick = event => {
      const link = event.target.closest?.('a[href^="#"]');
      if (link) reveal(link.getAttribute('href'));
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onClick);
    return () => { preload.disconnect(); window.removeEventListener('hashchange', onHashChange); document.removeEventListener('click', onClick); };
  }, [currentPage]);
}

// One intentional order for Work, the home feature, and the comparison layouts.
const orderedProjects = site.projectOrder.map(id => projects.find(project => project.id === id))
    .filter(Boolean)
    .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));
const flagshipProject = orderedProjects.find(project => project.id === site.flagshipProjectId);

const focusOptions = [
  { value: 'about-story', label: 'Business Context', meta: 'The why', controls: 'about-story', description: 'How operations work informs the tools I build.' },
  { value: 'approach', label: 'Engineering Approach', meta: 'The process', controls: 'approach', description: 'Discover, research, specify, implement, verify, and deliver.' },
  { value: 'hobbies', label: 'Curious Interests', meta: 'Outside work', controls: 'hobbies', description: 'The interests and hobbies that keep me curious.' },
];

export default function App({ page = 'home', projectSlug }) {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState(0);
  const [backgroundFocus, setBackgroundFocus] = useState('about-story');
  useCaseStudyAnchors(page);
  const roleOptions = site.experience.map((item, index) => ({ value: index, label: item.title, meta: item.dates, controls: 'role-detail', description: `${item.organization} · ${item.dates}` }));
  const selectFocus = value => {
    setBackgroundFocus(value);
    document.getElementById(value)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };
  useEffect(() => setupScrollReveals(), [page]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLandscape, setShowLandscape] = useState(() => page === 'home' && window.matchMedia('(min-width: 1200px)').matches);
  useEffect(() => {
    if (page !== 'home') return;
    const viewport = window.matchMedia('(min-width: 1200px)');
    const update = () => setShowLandscape(viewport.matches);
    viewport.addEventListener('change', update);
    return () => viewport.removeEventListener('change', update);
  }, [page]);
  useEffect(() => {
    let scrollbarTimeout;
    const root = document.documentElement;
    root.classList.add('scrollbar-auto-hide');
    const showScrollbar = () => {
      root.classList.add('scrollbar-visible');
      window.clearTimeout(scrollbarTimeout);
      scrollbarTimeout = window.setTimeout(() => root.classList.remove('scrollbar-visible'), 900);
    };
    const updateHeader = () => {
      setIsScrolled(window.scrollY > 120);
    };
    const onScroll = () => { showScrollbar(); updateHeader(); };
    const onPointerMove = event => {
      if (event.clientX >= root.clientWidth - 20) showScrollbar();
    };
    updateHeader();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', updateHeader);
    return () => {
      window.clearTimeout(scrollbarTimeout);
      root.classList.remove('scrollbar-auto-hide', 'scrollbar-visible');
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateHeader);
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}><div className="wrap header-inner">
        <a className="brand" href={siteHref()}><span className="brand-mark" aria-hidden="true">DG.</span><span>{site.name}<small>BUSINESS + TECHNOLOGY</small></span></a>
        <SiteNavigation currentPage={page === 'project' ? 'work' : page} />
        <a className="header-resume" href={assetHref(site.resume)}>Résumé <Arrow /></a>
        <MobileNavigation currentPage={page === 'project' ? 'work' : page} />
      </div></header>
      <main id="main" tabIndex={-1}>
        {page === 'project' && <ProjectPage slug={projectSlug} />}
        {page === 'home' && <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">{site.eyebrow}</p>
            <h1 id="hero-title"><span className="hero-name">{site.name}</span><span className="hero-tagline">{site.headline}</span></h1>
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-actions">
              <a className="button button--primary" href={siteHref('work/')}>Explore my work<Arrow /></a>
              <a className="button button--secondary" href={assetHref(site.resume)} download>Download résumé<Arrow /></a>
            </div>
            <p className="hero-availability"><span className="dot" aria-hidden="true" />{site.availability}</p>
            <div className="hero-links"><a className="button button--secondary" href={siteHref("contact/")}>Contact me</a><a className="button button--secondary" href={site.linkedin}>LinkedIn</a><a className="button button--secondary" href={site.github}>GitHub</a></div>
          </div>
          {showLandscape && <Suspense fallback={null}><ProjectLandscape projects={orderedProjects} /></Suspense>}
        </section>}
        {page === 'home' && <section className="capabilities wrap" aria-label="Professional capabilities">
          {site.capabilities.map(capability => <div className="capability" key={capability.title}>
            <h2>{capability.title}</h2><p>{capability.description}</p>
          </div>)}
        </section>}
        {page === 'home' && flagshipProject && <section className="flagship wrap" aria-labelledby="flagship-title">
          <div className="flagship__copy">
            <p className="eyebrow">Featured project</p>
            <h2 id="flagship-title">{flagshipProject.title}</h2>
            <p>{flagshipProject.summary}</p>
            <p className="flagship__role">{flagshipProject.cardContribution}</p>
            <a className="button button--secondary" href={siteHref(`work/${projectPages.find(item => item.projectId === flagshipProject.id)?.slug}/`)}>Explore the project<Arrow /></a>
          </div>
          <div className="flagship__media">
            <img src={assetHref(flagshipProject.image.src)} alt={flagshipProject.image.alt} width={flagshipProject.image.width} height={flagshipProject.image.height} loading="lazy" />
            <div className="flagship__gallery">{(flagshipProject.gallery || []).slice(0, 3).map(image => <a key={image.src} href={assetHref(image.src)} aria-label={`Open ${image.alt}`}><img src={assetHref(image.src)} alt={image.alt} width={image.width} height={image.height} loading="lazy" /></a>)}</div>
          </div>
        </section>}
        {page === 'home' && <section className="home-featured wrap" aria-labelledby="featured-title">
          <div className="home-featured__heading">
            <div><p className="eyebrow">Selected work</p><h2 id="featured-title">Projects in practice.</h2><p>A few ways I’ve connected software, data, and people’s work.</p></div>
            <a href={siteHref('work/')} className="featured-all">See all projects</a>
          </div>
          <div className="featured-grid">{orderedProjects.slice(0, site.featuredProjectCount).map(project => <FeaturedCard key={project.id} project={project} />)}</div>
        </section>}
        {page === 'home' && <section className="home-next wrap" aria-label="More about Diego">
          <div><p className="eyebrow">The work behind the work</p><h2>Curious about the person behind the projects?</h2></div>
          <div><p>I support University Advancement operations at NJIT and build tools that help make information easier to use.</p><div className="home-next__links"><a className="button button--secondary" href={siteHref('background/')}>About me</a><a className="button button--secondary" href={siteHref('experience/')}>Experience</a></div></div>
        </section>}
        {page === 'home' && <section className="layout-preview wrap" aria-labelledby="layout-preview-title"><div><p className="eyebrow">Layout experiments</p><h2 id="layout-preview-title">Two ways to explore.</h2><p>The same work and experience, with a different starting point.</p></div><div className="layout-preview-links"><a className="button button--secondary" href={siteHref('layout-options/?view=cards')}>Projects first<Arrow /></a><a className="button button--secondary" href={siteHref('layout-options/?view=index')}>Experience first<Arrow /></a></div></section>}
        {page === 'work' && <section className="section section--work wrap" id="work" aria-labelledby="work-title">
          <SectionHeader label="SELECTED WORK" visual="work" title="Projects with a purpose." id="work-title" description="Software, data, and operations projects—with my role and the evidence close at hand." />
          <Accordion.Root className="project-grid" id="project-grid" type="multiple">
            {orderedProjects.map((project, index) => <ProjectCard key={project.id} project={project} eager={index === 0} />)}
          </Accordion.Root>
          <div className="operations-links"><h2>More operations work</h2><a href={siteHref('work/pledge-reminders/')}>Pledge Reminder Automation<Arrow /></a><a href={siteHref('work/registration-reconciliation/')}>Registration Reconciliation<Arrow /></a></div>
        </section>}
        {page === 'background' && <section className="section wrap" id="about" aria-labelledby="about-title">
          <SectionHeader label="BACKGROUND & APPROACH" visual="background" title="The person behind the projects." id="about-title" description="Business context, hands-on building, and the interests that keep me curious." widgetLabel="Approach focus" options={focusOptions} selected={backgroundFocus} onSelect={selectFocus} />
          <div className="background-grid">
            <article id="about-story" className={`about-copy${backgroundFocus === 'about-story' ? ' background-card--selected' : ''}`}><p className="eyebrow">My story</p><h2>From the workflow to the build.</h2><p className="lead">{site.about}</p><p>{site.aboutDetail}</p><h3 className="small-heading">What I’m exploring</h3><ul className="interest-list">{site.interests.map(interest => <li key={interest}>{interest}</li>)}</ul></article>
            <div className={`approach-content${backgroundFocus === 'approach' ? ' background-card--selected' : ''}`} id="approach"><p className="eyebrow">My approach</p><h2>Engineering Approach</h2><div className="principles">{[['Business discovery', 'Understand the problem and its organizational impact.'], ['Research', 'Investigate reliable technical approaches.'], ['Specification', 'Define requirements and acceptance criteria.'], ['Implementation', 'Develop solutions using appropriate tools and AI agents.'], ['Verification', 'Review, test, and validate system behavior.'], ['Delivery', 'Document outcomes and preserve knowledge.']].map(([title, description], index) => <div key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></div>)}</div><p className="approach-summary">Across projects, I compare trade-offs against the workflow, then check results with available tests and evidence before describing their impact.</p></div>
          </div>
          <section className={`hobbies-block${backgroundFocus === 'hobbies' ? ' background-card--selected' : ''}`} id="hobbies" aria-labelledby="hobbies-title"><p className="eyebrow">Outside work</p><h2 id="hobbies-title">What keeps me curious</h2><ul className="hobby-list">{site.hobbies.map(hobby => <li key={hobby}>{hobby}</li>)}</ul></section>
        </section>}
        {page === 'experience' && <section className="section wrap" id="experience" aria-labelledby="experience-title"><SectionHeader label="EXPERIENCE & INVOLVEMENT" visual="experience" title="Where I’ve put the work to use." id="experience-title" description="Choose a role to see the responsibilities, deliverables, and documented results." widgetLabel="Role selector" options={roleOptions} selected={selectedRoleIndex} onSelect={setSelectedRoleIndex} /><ExperienceTimeline items={site.experience} selectedIndex={selectedRoleIndex} onSelect={setSelectedRoleIndex} /><div className="skills-area"><h2>Skills used in projects and coursework</h2><SkillGroups groups={site.skillGroups} /></div><CredentialsAndInvolvement items={site.credentialsAndInvolvement} /></section>}
        {page === 'contact' && <section className="section contact wrap" id="contact" aria-labelledby="contact-title">
          <header className="contact-hero">
            <div className="contact-hero__meta"><span className="contact-hero__label"><span aria-hidden="true">●</span> CONTACT</span><span className="contact-hero__availability"><span aria-hidden="true">●</span> Available for opportunities · EST</span></div>
            <div className="contact-hero__grid"><h1 id="contact-title">Let’s make something useful.</h1><p>Have an opportunity or a project in mind? I’d welcome a conversation.</p></div>
          </header>
          <ContactActions email={site.email} resume={site.resume} resumeDetailed={site.resumeDetailed} linkedin={site.linkedin} github={site.github} />
        </section>}
      </main>
      <footer className="wrap"><span>© {new Date().getFullYear()} {site.name}</span><a href="#main">Back to top ↑</a><TextLink href={site.portfolioRepo}>Portfolio source</TextLink></footer>
    </>
  );
}

