import site from '../src/content/site.json';
import projects from '../src/content/projects.json';
import '../src/style.css';
import './style.css';
import { setupScrollReveals } from '../src/scrollReveals';

const ordered = site.projectOrder
  .map(id => projects.find(project => project.id === id))
  .filter(Boolean);

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}
function link(label, url) {
  const anchor = element('a', '', label);
  anchor.href = url;
  if (/^https?:/.test(url)) anchor.rel = 'noopener noreferrer';
  return anchor;
}
document.querySelector('#profile-title').textContent = site.name;
document.querySelector('#profile-intro').textContent = site.intro + ' ' + site.professionalFocus;
const profileLinks = document.querySelector('#profile-links');
[
  ['Open résumé (PDF)', '../' + site.resume.replace('./assets/', '')],
  ['Detailed résumé (PDF)', '../' + site.resumeDetailed.replace('./assets/', '')],
  ['GitHub profile', site.github],
  ['LinkedIn profile', site.linkedin],
  ['Portfolio repository', site.portfolioRepo],
].forEach(([label, url]) => profileLinks.append(link(label, url)));

const container = document.querySelector('#projects');
ordered.forEach(project => {
  const card = element('article', 'project');
  const label = element('p', 'project-label', project.kind + ' · ' + project.status);
  const heading = element('h3', '', project.title);
  const summary = element('p', 'summary', project.summary);
  const contribution = element('p', 'contribution');
  contribution.append(element('strong', '', 'My contribution: '), document.createTextNode(project.cardContribution));
  const actions = element('div', 'project-links');
  actions.append(link('Contribution & evidence', '../work/#' + encodeURIComponent(project.id)));
  project.links?.filter(item => /github\.com/.test(item.url)).forEach(item => {
    actions.append(link(item.label, item.url));
  });
  if (project.demoUrl) actions.append(link('Live project', project.demoUrl));
  card.append(label, heading, summary, contribution, actions);
  container.append(card);
});

function factCard(title, detail, description, destination, label) {
  const card = element('article', 'fact-card');
  card.append(element('h3', '', title), element('p', 'fact-detail', detail), element('p', '', description));
  if (destination) card.append(link(label, destination));
  return card;
}
site.experience.forEach(item => document.querySelector('#experience-list').append(
  factCard(item.title, `${item.organization} · ${item.dates}`, item.summary),
));
site.credentialsAndInvolvement.forEach(item => document.querySelector('#credentials-list').append(
  factCard(item.title, `${item.organization} · ${item.status}`, item.description, item.url, item.linkLabel),
));
site.skillGroups.forEach(group => {
  const card = element('section', 'fact-card');
  card.append(element('h3', '', group.label));
  const list = element('ul');
  group.items.forEach(item => list.append(element('li', '', item)));
  card.append(list);
  document.querySelector('#skills-list').append(card);
});

const buttons = {cards: document.querySelector('#cards'), index: document.querySelector('#index')};
const descriptions = {
  cards: 'Projects and contributions come first, followed by experience, qualifications, and skills.',
  index: 'Experience, qualifications, and skills come first; every project and case study remains below.',
};
const sectionLinks = {
  cards: [['Projects', 'projects-section'], ['Group project status', 'group-section'], ['Experience', 'experience-section'], ['Qualifications', 'credentials-section'], ['Skills', 'skills-section']],
  index: [['Experience', 'experience-section'], ['Qualifications', 'credentials-section'], ['Skills', 'skills-section'], ['Projects', 'projects-section'], ['Group project status', 'group-section']],
};
function setView(view) {
  if (!(view in buttons)) view = 'cards';
  container.className = 'projects ' + view;
  Object.entries(buttons).forEach(([name, button]) => button.setAttribute('aria-pressed', String(name === view)));
  document.querySelector('#layout-description').textContent = descriptions[view];
  const sections = document.querySelector('#layout-sections');
  const navigation = document.querySelector('#section-nav');
  navigation.replaceChildren();
  sectionLinks[view].forEach(([label, id]) => {
    navigation.append(link(label, `#${id}`));
    sections.append(document.getElementById(id));
  });
  const url = new URL(location.href);
  url.searchParams.set('view', view);
  history.replaceState(null, '', url);
}
Object.entries(buttons).forEach(([view, button]) => button.addEventListener('click', () => setView(view)));
setView(new URLSearchParams(location.search).get('view'));
setupScrollReveals();
