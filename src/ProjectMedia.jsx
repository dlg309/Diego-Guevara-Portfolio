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
  return <img className={className} src={assetHref(image.src)} alt={image.alt} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

