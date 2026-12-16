// Resolve links from either the home page or a nested page on GitHub Pages.
export const siteHref = (path = '') => `${document.documentElement.dataset.root || '.'}/${path.replace(/^\/+/, '')}`;
export const assetHref = (href = '') => href.startsWith('./assets/') ? siteHref(href.slice('./assets/'.length)) : href;

export function Arrow({ down = false }) {
  return <span aria-hidden="true" className="arrow">{down ? '↓' : '↗'}</span>;
}

export function TextLink({ href, children, className = 'text-link' }) {
  if (!href) return null;
  return <a className={className} href={assetHref(href)}>{children}<Arrow /></a>;
}

export function ProjectImage({ image, eager = false, className = '' }) {
  return <img className={className} src={assetHref(image.src)} alt={image.alt} width={image.width} height={image.height} data-shape={image.height > image.width ? 'phone' : undefined} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

export function ProjectVideo({ project, className = '' }) {
  const { image, demoVideo } = project;
  return <video className={className} controls playsInline preload="none" poster={assetHref(image.src)}
    src={assetHref(demoVideo.src)} aria-label={`${project.title} gameplay demo`}
    style={{ aspectRatio: `${image.width} / ${image.height}` }}>
    {demoVideo.captions && <track kind="captions" src={assetHref(demoVideo.captions)} srcLang="en" label="English captions" />}
  </video>;
}
