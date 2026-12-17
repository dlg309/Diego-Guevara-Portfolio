// Shared page header for Work, Experience and Background: an outlined icon
// tile, the page title, and the page's own interactive hologram.
import HoloCanvas from './HoloCanvas';

const icons = {
  work: { strokeWidth: 1, art: <><path d="M32 5 55 18v28L32 59 9 46V18ZM9 18l23 14 23-14M32 32v27M32 5v15L20 27v14l12 7 12-7V27L32 20M20 27l12 7 12-7M32 34v14" /><circle cx="32" cy="5" r="3" /><circle cx="55" cy="18" r="3" /><circle cx="55" cy="46" r="3" /><circle cx="32" cy="59" r="3" /><circle cx="9" cy="46" r="3" /><circle cx="9" cy="18" r="3" /></> },
  experience: { strokeWidth: 1.15, art: <><path d="M6 23H58V59H6ZM23 23V13H41V23M6 39H58M19 48V52M45 48V52" /><circle cx="6" cy="23" r="3.5" /><circle cx="58" cy="23" r="3.5" /><circle cx="6" cy="59" r="3.5" /><circle cx="58" cy="59" r="3.5" /><circle cx="32" cy="39" r="3.5" /></> },
  background: { strokeWidth: 1.15, art: <><path d="M12 59a20 20 0 0 1 40 0ZM32 13V4M22 21L6 9M42 21L58 9" /><circle cx="32" cy="23" r="10" /><circle cx="12" cy="59" r="3.5" /><circle cx="52" cy="59" r="3.5" /><circle cx="6" cy="9" r="3.5" /><circle cx="32" cy="4" r="3.5" /><circle cx="58" cy="9" r="3.5" /></> },
};

// Each page names its hologram explicitly.
const holograms = { work: 'crystal', experience: 'signal', background: 'orbital' };

export default function PageHero({ icon, id, title, description }) {
  const { strokeWidth, art } = icons[icon];
  return <header className="page-hero" data-page-hero={icon}><div className="page-hero__inner">
    <span className="page-hero__icon" aria-hidden="true"><svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" strokeWidth={strokeWidth}>{art}</svg></span>
    <div className="page-hero__copy"><h1 id={id}>{title}</h1><p>{description}</p></div>
    <HoloCanvas variant={holograms[icon]} />
  </div></header>;
}
