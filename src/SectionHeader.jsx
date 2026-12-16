// The selector under the Experience and Background page headers.
export default function SectionHeader({ widgetLabel, options = [], selected, onSelect }) {
  const active = options.find(option => option.value === selected) || options[0];
  return <div className="section-header__widget">
    <div className="section-header__widget-top"><span>{widgetLabel}</span><span className="section-header__active" aria-live="polite">Active: <strong>{active.label}</strong></span></div>
    <div className="section-header__choices" role="group" aria-label={widgetLabel}>{options.map(option => <button key={option.value} type="button" className="section-header__choice" aria-pressed={option.value === selected} aria-controls={option.controls} onClick={() => onSelect(option.value)}><span>{option.label}</span>{option.meta && <small>{option.meta}</small>}</button>)}</div>
    <p className="section-header__note">{active.description}</p>
  </div>;
}
