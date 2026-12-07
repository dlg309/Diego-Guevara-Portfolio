export default function SectionHeader({ number, label, title, description, id, widgetLabel, options, selected, onSelect }) {
  const active = options.find(option => option.value === selected) || options[0];
  return (
    <header className="section-header">
      <div className="section-header__meta">
        <p className="section-header__index"><span aria-hidden="true" className="section-header__dot" />{number} / {label}</p>
        <span className="section-header__context">{widgetLabel}</span>
      </div>
      <div className="section-header__intro">
        <h1 id={id}>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="section-header__widget">
        <div className="section-header__widget-top">
          <span>{widgetLabel}</span>
          <span className="section-header__active" aria-live="polite">Active: <strong>{active.label}</strong></span>
        </div>
        <div className="section-header__choices" role="group" aria-label={widgetLabel}>
          {options.map(option => <button
            key={option.value}
            type="button"
            className="section-header__choice"
            aria-pressed={option.value === selected}
            aria-controls={option.controls}
            onClick={() => onSelect(option.value)}
          ><span>{option.label}</span>{option.meta && <small>{option.meta}</small>}</button>)}
        </div>
        <p className="section-header__note" aria-live="polite">{active.description}</p>
      </div>
    </header>
  );
}
