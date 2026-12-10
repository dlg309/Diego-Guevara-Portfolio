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

<<<<<<< HEAD
function ProjectVideo({ project, className = '' }) {
  const { image, demoVideo } = project;
  return <video className={className} controls playsInline preload="none" poster={assetHref(image.src)}
    src={assetHref(demoVideo.src)} aria-label={`${project.title} gameplay demo`}
    style={{ aspectRatio: `${image.width} / ${image.height}` }}>
    {demoVideo.captions && <track kind="captions" src={assetHref(demoVideo.captions)} srcLang="en" label="English captions" />}
  </video>;
}

function ImageFigure({ image, className = '' }) {
  return (
    <figure className={`image-figure ${className}`}>
      <ProjectImage image={image} />
      <figcaption>{image.caption}{image.fullSize && <> <a href={assetHref(image.src)}>{image.linkLabel || <>Open full image<span className="sr-only">: {image.alt}</span></>}</a></>}</figcaption>
    </figure>
  );
}

export function ProjectMedia({ project, detail = false, eager = false }) {
  const { image, gallery = [] } = project;
  if (!image && project.mediaNote) return <div className="source-evidence"><p className="eyebrow">{project.mediaLabel}</p><p>{project.mediaNote}</p><TextLink href={project.links?.[0]?.url}>{project.links?.[0]?.label}</TextLink></div>;
  if (!image) return null;
  if (!detail) {
    const phones = project.galleryLayout === 'phone';
    return (
      <figure className={`project-media ${phones ? 'project-media--phones' : ''}`}>
        <div className={`media-viewport ${project.previewFit === 'top' ? 'media-viewport--top' : project.previewFit === 'natural' ? 'media-viewport--natural' : ''}`}>
          {phones ? <div className="phone-pair">{[image, gallery[0]].filter(Boolean).map((item, index) => <ProjectImage key={item.src} image={item} eager={eager && index === 0} />)}</div> : project.demoVideo?.src ? <ProjectVideo project={project} className="project-preview-video" /> : <ProjectImage image={image} eager={eager} />}
        </div>
        <figcaption>{project.demoVideo?.src ? project.demoVideo.thumbnailCaption || project.demoVideo.caption : project.cardCaption || image.caption}</figcaption>
      </figure>
    );
  }
  const phones = project.galleryLayout === 'phone';
  const detailImages = project.thumbnailOnly && project.demoVideo?.src ? gallery : [image, ...gallery];
  const leading = detailImages.slice(0, phones ? 2 : 1);
  const additional = detailImages.slice(phones ? 2 : 1);
  const demoVideo = project.demoVideo;
  return (
    <div className="case-media">
      {demoVideo?.src && <figure className="demo-video">
        <ProjectVideo project={project} />
        <figcaption>{demoVideo.caption}</figcaption>
      </figure>}
      <div className={phones ? 'phone-gallery' : 'screenshot-gallery'}>{leading.map(item => <ImageFigure key={item.src} image={item} />)}</div>
      {additional.length > 0 && <details className="more-screens"><summary>More screenshots<span className="sr-only"> for {project.title}</span><span aria-hidden="true">+</span></summary><div className={phones ? 'phone-gallery' : 'screenshot-gallery'}>{additional.map(item => <ImageFigure key={item.src} image={item} />)}</div></details>}
    </div>
  );
}

=======
>>>>>>> 8063454f597b6117f514de79620a1c018a3f87af
