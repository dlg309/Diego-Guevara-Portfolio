function HeaderVisual({ type, selected }) {
  if (!type) return null;
  const labels = type === 'experience' ? ['OPERATIONS', 'SERVICE', 'CIVIC'] : type === 'background' ? ['BUSINESS CONTEXT', 'HANDS-ON BUILDING', 'INTERESTS'] : ['SOFTWARE', 'DATA', 'OPERATIONS'];
  const active = type === 'experience' ? selected : type === 'background' ? ['about-story', 'approach', 'hobbies'].indexOf(selected) : -1;
  return <svg className="section-header__visual" viewBox="0 0 480 150" role="img" aria-label={type === 'work' ? 'Software, data, and operations connected to useful outputs' : type === 'experience' ? 'Operations, service, and civic roles' : 'Curiosity connecting business context, hands-on building, and interests'}>
    {type === 'background' ? <>
      <text x="12" y="66">CURIOUS</text><text x="12" y="84">EXPLORATION</text>
      <circle cx="128" cy="73" r="5" className="visual-node" />
      {labels.map((label, i) => <g key={label} className={active === i ? 'visual-active' : ''}>
        <path d={`M133 73 Q 190 73 254 ${28 + i * 48}`} />
        <circle cx="254" cy={28 + i * 48} r="5" className="visual-node" />
        <text x="268" y={33 + i * 48}>{label}</text>
      </g>)}
    </> : <>
      <path d="M72 72H408" strokeDasharray={type === 'experience' ? '2 5' : 'none'} />
      {labels.map((label, i) => {
        const x = 72 + i * 168;
        return <g key={label} className={active === i ? 'visual-active' : ''}>
          {type === 'work' && <path d={`M${x} 62l20-12 20 12-20 12z M${x} 62v28l20 12 20-12V62 M${x+20} 74v28`} />}
          <circle cx={x + (type === 'work' ? 20 : 0)} cy={type === 'work' ? 74 : 72} r={type === 'work' ? 3 : 6} className="visual-node" />
          <text x={x + (type === 'work' ? 20 : 0)} y="130" textAnchor="middle">{label}</text>
        </g>;
      })}
    </>}
  </svg>;
}

export default function SectionHeader({ label, title, description, id, widgetLabel, options = [], selected, onSelect, visual }) {
  const active = options.find(option => option.value === selected) || options[0];
  return <header className="section-header">
    <div className="section-header__meta"><p className="section-header__index"><span aria-hidden="true" className="section-header__dot" />{label}</p>{widgetLabel && <span className="section-header__context">{widgetLabel}</span>}</div>
    <div className="section-header__intro">
      <h1 id={id}>{title}</h1>
      <div className="section-header__aside"><HeaderVisual type={visual} selected={selected} /><p>{description}</p></div>
    </div>
    {options.length > 0 && <div className="section-header__widget">
      <div className="section-header__widget-top"><span>{widgetLabel}</span>{visual !== 'background' && <span className="section-header__active" aria-live="polite">Active: <strong>{active.label}</strong></span>}</div>
      <div className="section-header__choices" role="group" aria-label={widgetLabel}>{options.map(option => <button key={option.value} type="button" className="section-header__choice" aria-pressed={option.value === selected} aria-controls={option.controls} onClick={() => onSelect(option.value)}><span>{option.label}</span>{option.meta && <small>{option.meta}</small>}</button>)}</div>
      <p className="section-header__note" aria-live="polite">{active.description}</p>
    </div>}
  </header>;
}
