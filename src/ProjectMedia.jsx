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

// Screenshots wider than 700px have a 640px WebP copy in visuals/thumbs/ (npm run assets:thumbs).
function imageSrcSet(image) {
  if (!(image.width > 700) || !/\.(png|jpe?g)$/i.test(image.src)) return undefined;
  const thumbnail = image.src.replace(/visuals\/([^/]+)\.(png|jpe?g)$/i, 'visuals/thumbs/$1.webp');
  return `${assetHref(thumbnail)} 640w, ${assetHref(image.src)} ${image.width}w`;
}

export function ProjectImage({ image, eager = false, className = '', sizes = '(max-width: 760px) 100vw, 50vw' }) {
  return <img className={className} src={assetHref(image.src)} srcSet={imageSrcSet(image)} sizes={imageSrcSet(image) ? sizes : undefined} alt={image.alt} width={image.width} height={image.height} data-shape={image.height > image.width ? 'phone' : undefined} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

export function ProjectVideo({ project, className = '' }) {
  const { image, demoVideo } = project;
  // A captions track renders when the project record provides one (demoVideo.captions).
  // eslint-disable-next-line jsx-a11y/media-has-caption
  return <video className={className} controls playsInline preload="none" poster={assetHref(image.src)}
    src={assetHref(demoVideo.src)} aria-label={`${project.title} gameplay demo`}
    style={{ aspectRatio: `${image.width} / ${image.height}` }}>
    {demoVideo.captions && <track kind="captions" src={assetHref(demoVideo.captions)} srcLang="en" label="English captions" />}
  </video>;
}
