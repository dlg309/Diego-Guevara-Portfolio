// Shared page header for Work, Experience and Background: a small line
// drawing beside the page title, in the page's accent colour.
const icons = {
  work: <><path d="M32 5 55 18v28L32 59 9 46V18ZM9 18l23 14 23-14M32 32v27M32 5v15L20 27v14l12 7 12-7V27L32 20M20 27l12 7 12-7M32 34v14" /><circle cx="32" cy="5" r="3" /><circle cx="55" cy="18" r="3" /><circle cx="55" cy="46" r="3" /><circle cx="32" cy="59" r="3" /><circle cx="9" cy="46" r="3" /><circle cx="9" cy="18" r="3" /></>,
  experience: <><path d="M9 22h46v32H9ZM24 22v-9h16v9M9 36h46M32 32v8M20 44v4M44 44v4" /><circle cx="9" cy="22" r="3" /><circle cx="55" cy="22" r="3" /><circle cx="55" cy="54" r="3" /><circle cx="9" cy="54" r="3" /><circle cx="32" cy="36" r="3" /></>,
  background: <><circle cx="32" cy="24" r="9" /><path d="M14 56c0-11 8-18 18-18s18 7 18 18M23 18 9 9M41 18l14-9M32 15V4M14 56h36" /><circle cx="9" cy="9" r="3" /><circle cx="55" cy="9" r="3" /><circle cx="32" cy="4" r="3" /><circle cx="14" cy="56" r="3" /><circle cx="50" cy="56" r="3" /></>,
};

export default function PageHero({ icon, id, title, description }) {
  return <header className="page-hero"><div className="wrap page-hero__inner">
    <span className="page-hero__icon" aria-hidden="true"><svg viewBox="0 0 64 64" width="58" height="58" fill="none" stroke="currentColor" strokeWidth="1">{icons[icon]}</svg></span>
    <div><h1 id={id}>{title}</h1><p>{description}</p></div>
  </div></header>;
}
