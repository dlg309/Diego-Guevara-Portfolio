import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';
import { siteHref } from './ProjectMedia.jsx';
import pages from './content/project-pages.json';
import './style.css';

const page = document.documentElement.dataset.page || 'home';
const legacySections = {
  work: 'work/',
  'case-studies': 'work/',
  about: 'background/',
  approach: 'background/#approach',
  experience: 'experience/',
  contact: 'contact/',
};

let id = '';
try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { /* Ignore malformed old fragments. */ }
const legacyProject = pages.find(entry => entry.projectId === id) || pages.find(entry => entry.slug === id);
let destination;
if (['home', 'work', 'case-studies'].includes(page) && legacyProject) destination = `work/${legacyProject.slug}/`;
else if (page === 'home' && Object.hasOwn(legacySections, id)) destination = legacySections[id];
else if (page === 'case-studies') destination = 'work/';

if (destination) window.location.replace(siteHref(destination));
else {
  // Render synchronously while the render-blocking entry script runs, so the
  // first painted frame and cross-page view transitions show the real page.
  const root = createRoot(document.getElementById('root'));
  flushSync(() => root.render(<App page={page} projectSlug={document.documentElement.dataset.project} />));
}
