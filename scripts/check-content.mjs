import { readFileSync, lstatSync, readdirSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep } from 'node:path';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const site = readJson('src/content/site.json');
const projects = readJson('src/content/projects.json');
const projectPages = readJson('src/content/project-pages.json');
const caseStudies = readJson('src/content/case-studies.json');
const engineering = readJson('src/content/engineering.json');
const publicRoot = resolve('public');
const failures = [];

function check(condition, description) {
  if (!condition) failures.push(description);
}

function checkExternalUrl(value, description) {
  try {
    const url = new URL(value);
    check(url.protocol === 'https:' && !url.username && !url.password, `${description} must be an HTTPS URL without credentials`);
  } catch {
    failures.push(`${description} must be a valid HTTPS URL`);
  }
}

function checkAsset(value, description) {
  if (typeof value !== 'string' || !value.startsWith('./assets/')) {
    failures.push(`${description} must start with ./assets/`);
    return;
  }
  const path = resolve(publicRoot, value.slice('./assets/'.length));
  const relativePath = relative(publicRoot, path);
  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
    failures.push(`${description} must stay within public/`);
    return;
  }
  try {
    check(lstatSync(path).isFile(), `${description} must be a regular file in public/`);
  } catch {
    failures.push(`${description} does not exist in public/`);
  }
}

function checkImage(image, description) {
  checkAsset(image.src, `${description} image`);
  check(typeof image.alt === 'string' && image.alt.trim().length > 0, `${description} needs descriptive alt text`);
  check(typeof image.caption === 'string' && image.caption.trim().length > 0, `${description} needs a caption`);
}

for (const key of ['github', 'portfolioRepo', 'linkedin']) checkExternalUrl(site[key], `site.${key}`);
check(typeof site.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email), 'site.email must be a valid email address');
checkAsset(site.resume, 'site.resume');
checkAsset(site.resumeDetailed, 'site.resumeDetailed');
check(Array.isArray(site.skillGroups) && site.skillGroups.length === 5 && site.skillGroups.every(group => group.label && group.items?.length), 'site.skillGroups must contain five populated groups');
check(Array.isArray(site.credentialsAndInvolvement) && site.credentialsAndInvolvement.length > 0, 'site.credentialsAndInvolvement must be populated');
for (const item of site.credentialsAndInvolvement || []) if (item.url) checkExternalUrl(item.url, `${item.title} link`);
check(Array.isArray(projects) && projects.length > 0, 'projects must be a nonempty array');
const projectIds = projects.map((project) => project.id);
check(projects.some(project => project.id === site.flagshipProjectId && project.image), 'site.flagshipProjectId must select a project with an image');
check(projectPages.length === new Set(projectPages.map(page => page.slug)).size, 'project page slugs must be unique');
check(projectIds.every(id => projectPages.some(page => page.projectId === id)), 'Every listed project needs a dedicated page');
check(projectPages.every(page => caseStudies[page.slug]), 'Every project route needs a structured case study');
check(projectPages.every(page => engineering[page.slug]), 'Every project route needs an engineering record');
for (const [slug, details] of Object.entries(engineering)) {
  check(Boolean(caseStudies[slug]), `${slug} engineering record needs a case study`);
  for (const key of ['problem', 'investigation', 'alternatives', 'implementation', 'verification', 'lesson']) check(typeof details.decision?.[key] === 'string' && details.decision[key].trim(), `${slug} needs decision.${key}`);
  for (const key of ['delegated', 'failure', 'correction', 'validation']) check(typeof details.ai?.[key] === 'string' && details.ai[key].trim(), `${slug} needs ai.${key}`);
  check(typeof details.evidenceNote === 'string' && details.evidenceNote.trim(), `${slug} needs an evidence note`);
}
for (const [slug, study] of Object.entries(caseStudies)) {
  check(projectPages.some(page => page.slug === slug), `${slug} needs a project page`);
  for (const field of ['capability', 'overview', 'problem', 'solution', 'development', 'results', 'measurement']) check(typeof study[field] === 'string' && study[field].trim(), `${slug} needs ${field}`);
  check(Array.isArray(study.architecture) && study.architecture.length > 0, `${slug} needs architecture steps`);
  for (const field of ['diego', 'teammates', 'ai', 'thirdParty']) check(typeof study.attribution?.[field] === 'string' && study.attribution[field].trim(), `${slug} needs attribution.${field}`);
  check(Array.isArray(study.media) && study.media.length > 0, `${slug} needs media or a placeholder`);
  for (const [section, indices] of Object.entries(study.sourceSections || {})) {
    const entry = projectPages.find(page => page.slug === slug);
    const source = projects.find(project => project.id === entry?.projectId) || entry;
    check(['problem', 'solution', 'development', 'results'].includes(section) && Array.isArray(indices) && indices.every(index => Number.isInteger(index) && source?.sections?.[index]), `${slug} needs valid source-section references`);
  }
<<<<<<< HEAD
}

function checkAsset(value, description) {
  if (typeof value !== 'string' || !value.startsWith('./assets/')) {
    failures.push(`${description} must start with ./assets/`);
    return;
  }
  const path = resolve(publicRoot, value.slice('./assets/'.length));
  const relativePath = relative(publicRoot, path);
  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
    failures.push(`${description} must stay within public/`);
    return;
  }
  try {
    check(lstatSync(path).isFile(), `${description} must be a regular file in public/`);
  } catch {
    failures.push(`${description} does not exist in public/`);
  }
}

function checkImage(image, description) {
  checkAsset(image.src, `${description} image`);
  check(typeof image.alt === 'string' && image.alt.trim().length > 0, `${description} needs descriptive alt text`);
  check(typeof image.caption === 'string' && image.caption.trim().length > 0, `${description} needs a caption`);
}

for (const key of ['github', 'portfolioRepo', 'linkedin']) checkExternalUrl(site[key], `site.${key}`);
check(typeof site.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email), 'site.email must be a valid email address');
checkAsset(site.resume, 'site.resume');
checkAsset(site.resumeDetailed, 'site.resumeDetailed');
check(Array.isArray(site.skillGroups) && site.skillGroups.length === 5 && site.skillGroups.every(group => group.label && group.items?.length), 'site.skillGroups must contain five populated groups');
check(Array.isArray(site.credentialsAndInvolvement) && site.credentialsAndInvolvement.length > 0, 'site.credentialsAndInvolvement must be populated');
for (const item of site.credentialsAndInvolvement || []) if (item.url) checkExternalUrl(item.url, `${item.title} link`);
check(Array.isArray(projects) && projects.length > 0, 'projects must be a nonempty array');
const projectIds = projects.map((project) => project.id);
check(Array.isArray(site.projectOrder) && site.projectOrder.length === projectIds.length && new Set(site.projectOrder).size === projectIds.length && projectIds.every((id) => site.projectOrder.includes(id)), 'site.projectOrder must list every project exactly once');
check(Number.isInteger(site.featuredProjectCount) && site.featuredProjectCount > 0 && site.featuredProjectCount <= projectIds.length, 'site.featuredProjectCount must select a populated prefix of projectOrder');
check(site.projectOrder.slice(0, site.featuredProjectCount).every(id => projects.find(project => project.id === id)?.image), 'Featured projects require an image');
const ids = new Set();
for (const project of projects) {
  const name = project.title || 'Untitled project';
  check(typeof project.id === 'string' && /^[a-z0-9-]+$/.test(project.id), `${name} needs a URL-safe ID`);
  check(!ids.has(project.id), `${name} has a duplicate project ID`);
  ids.add(project.id);
  check(typeof project.role === 'string' && project.role.trim().length > 0, `${name} needs a documented role or an explicit role limitation`);
  check(typeof project.scope === 'string' && project.scope.trim().length > 0, `${name} needs a scope or timeline note`);
  check(typeof project.verifiedContribution === 'string' && project.verifiedContribution.trim().length > 0, `${name} needs a verified contribution or evidence limitation`);
  if (project.demoUrl) checkExternalUrl(project.demoUrl, `${name} demo`);
  if (project.image) checkImage(project.image, name);
  if (project.demoVideo?.src) {
    check(Boolean(project.image), `${name} demo video needs a poster image`);
    checkAsset(project.demoVideo.src, `${name} demo video`);
    check(/\.mp4$/i.test(project.demoVideo.src), `${name} demo video must be an MP4`);
    if (project.demoVideo.captions) checkAsset(project.demoVideo.captions, `${name} video captions`);
  }
  for (const image of project.gallery || []) checkImage(image, `${name} gallery`);
  for (const link of [...(project.links || []), ...(project.sections || []).flatMap((section) => section.links || [])]) {
    checkExternalUrl(link.url, `${name} link`);
  }
}

// Public files are copied to the deployed site. Catch common accidental secrets
// and symlinks before publishing without inspecting or printing file contents.
function checkPublicDirectory(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    const label = relative(publicRoot, path);
    if (entry.isSymbolicLink()) failures.push(`public/${label} must not be a symbolic link`);
    else if (entry.isDirectory()) {
      if (entry.name === '.git' || entry.name === 'private') failures.push(`public/${label} must not be published`);
      else checkPublicDirectory(path);
    } else if (/^\.env(?:\.|$)/i.test(entry.name) || /\.(?:pem|key|p12|pfx|map)$/i.test(entry.name)) {
      failures.push(`public/${label} must not be published`);
    }
  }
}
checkPublicDirectory(publicRoot);

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Content and public assets checked: ${projects.length} projects.`);
}
=======
  for (const group of study.media || []) check(!group.projectId || projectIds.includes(group.projectId), `${slug} media references an unknown project`);
}
for (const page of projectPages) {
  check(/^[a-z0-9-]+$/.test(page.slug), `Invalid project page slug: ${page.slug}`);
  check(!page.projectId || projectIds.includes(page.projectId), `${page.slug} references an unknown project`);
  check(lstatSync(resolve('work', page.slug, 'index.html')).isFile(), `${page.slug} needs a static HTML entry`);
}
check(Array.isArray(site.projectOrder) && site.projectOrder.length === projectIds.length && new Set(site.projectOrder).size === projectIds.length && projectIds.every((id) => site.projectOrder.includes(id)), 'site.projectOrder must list every project exactly once');
check(Number.isInteger(site.featuredProjectCount) && site.featuredProjectCount > 0 && site.featuredProjectCount <= projectIds.length, 'site.featuredProjectCount must select a populated prefix of projectOrder');
check(site.projectOrder.slice(0, site.featuredProjectCount).every(id => projects.find(project => project.id === id)?.image), 'Featured projects require an image');
const ids = new Set();
for (const project of projects) {
  const name = project.title || 'Untitled project';
  check(typeof project.id === 'string' && /^[a-z0-9-]+$/.test(project.id), `${name} needs a URL-safe ID`);
  check(!ids.has(project.id), `${name} has a duplicate project ID`);
  ids.add(project.id);
  check(typeof project.role === 'string' && project.role.trim().length > 0, `${name} needs a documented role or an explicit role limitation`);
  check(typeof project.scope === 'string' && project.scope.trim().length > 0, `${name} needs a scope or timeline note`);
  check(typeof project.verifiedContribution === 'string' && project.verifiedContribution.trim().length > 0, `${name} needs a verified contribution or evidence limitation`);
  if (project.demoUrl) checkExternalUrl(project.demoUrl, `${name} demo`);
  if (project.image) checkImage(project.image, name);
  for (const image of project.gallery || []) checkImage(image, `${name} gallery`);
  for (const link of [...(project.links || []), ...(project.sections || []).flatMap((section) => section.links || [])]) {
    checkExternalUrl(link.url, `${name} link`);
  }
}

// Public files are copied to the deployed site. Catch common accidental secrets
// and symlinks before publishing without inspecting or printing file contents.
function checkPublicDirectory(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    const label = relative(publicRoot, path);
    if (entry.isSymbolicLink()) failures.push(`public/${label} must not be a symbolic link`);
    else if (entry.isDirectory()) {
      if (entry.name === '.git' || entry.name === 'private') failures.push(`public/${label} must not be published`);
      else checkPublicDirectory(path);
    } else if (/^\.env(?:\.|$)/i.test(entry.name) || /\.(?:pem|key|p12|pfx|map)$/i.test(entry.name)) {
      failures.push(`public/${label} must not be published`);
    }
  }
}
checkPublicDirectory(publicRoot);

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Content and public assets checked: ${projects.length} projects.`);
}
>>>>>>> 8063454f597b6117f514de79620a1c018a3f87af
