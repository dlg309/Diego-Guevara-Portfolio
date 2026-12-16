import { siteHref } from './ProjectMedia';

const WIRES = 'M186 108H414L504 288 414 474H186L96 288Z M96 288H504 M186 108L300 288 414 108 M186 474L300 288 414 474';

const islands = [
  { slug: 'echo-mountain', label: 'Echo Mountain V3', description: 'Software engineering and iterative development', status: 'ACTIVE • FEATURED' },
  { slug: 'pledge-reminders', label: 'Pledge Reminder Automation', description: 'Business process automation' },
  { slug: 'zipheatmap', label: 'ZipHeatMap', description: 'Data validation and geographic analysis' },
  { slug: 'registration-reconciliation', label: 'Registration Reconciliation', description: 'Data analysis and integrity' },
  { slug: 'tempo-ai', label: 'Tempo AI', description: 'Applied AI and full-stack development' },
  { slug: 'customer-studio', label: 'Group Customer Studio', description: 'Customer-driven engineering' },
  { slug: 'alpfa-points', label: 'ALPFA NJIT Chapter App', description: 'Information systems and collaboration' },
];

function Column({ x, y, height }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M-10 0V${-height}l10 6V6Z`} fill="#45648a" />
    <path d={`M0 6V${-height + 6}l10-6V0Z`} fill="#6895c9" />
    <path d={`M-10 ${-height}l10-6 10 6-10 6Z`} fill="#badbff" />
  </g>;
}

const art = {
  'echo-mountain': <g>
    <path d="M-75 16L-20-87L45 16Z" fill="#405c7d" />
    <path d="M-20-87L-8-14L45 16Z" fill="#263d58" />
    <path d="M-20-87L-40-49L-25-54L-10-39L0-53Z" fill="#b8cce2" />
    <path d="M-8 16L35-54L80 16Z" fill="#597ba2" />
    <path d="M35-54L42-7L80 16Z" fill="#344f6e" />
    <path d="M35-54L21-30L35-34L48-29Z" fill="#c7ddff" />
    <path d="M-13-33L-28-11L-16 0L-27 16" fill="none" stroke="#a9caff" strokeWidth="2" strokeLinecap="round" />
  </g>,
  'pledge-reminders': <g>
    <rect x="-24" y="-87" width="65" height="87" rx="5" fill="#365479" stroke="#9abdea" />
    <path d="M-10-68H26M-10-54H15" stroke="#cee6ff" strokeWidth="5" />
    <rect x="-51" y="-39" width="91" height="60" rx="6" fill="#1b3452" stroke="#92bffe" strokeWidth="2" />
    <path d="M-50-36L-6-5 39-36" fill="#416995" stroke="#aed3ff" strokeWidth="3" />
  </g>,
  zipheatmap: <g>
    <path d="M-70-14L-10-49L69-4L9 31Z" fill="#263e57" stroke="#59718f" />
    <path d="M-50-13L-7-38L49-6L6 19Z" fill="none" stroke="#7894b5" strokeDasharray="3 4" />
    <Column x={-32} y={-8} height={26} />
    <Column x={-7} y={-21} height={54} />
    <Column x={17} y={-7} height={38} />
    <Column x={41} y={6} height={20} />
    <path d="M-49 7L-20 24M35-27L58-14" stroke="#a9caff" strokeWidth="2" />
  </g>,
  'registration-reconciliation': <g>
    <rect x="-58" y="-77" width="78" height="82" rx="7" fill="#203d60" stroke="#90b7e5" />
    <rect x="-20" y="-58" width="78" height="82" rx="7" fill="#345377" stroke="#a9caff" />
    <path d="M-37-35H33L20-48M37-10H-33L-20 3" stroke="#b9dcff" strokeWidth="7" strokeLinejoin="round" fill="none" />
  </g>,
  'tempo-ai': <g>
    <path d="M-48-72L60-61V18L-48 7Z" fill="#263e5b" stroke="#597ba2" />
    <rect x="-55" y="-80" width="108" height="86" rx="7" fill="#142238" stroke="#a9caff" />
    <path d="M-55-55H53" stroke="#597ba2" />
    <path d="M-31-87V-72M28-87V-72" stroke="#c7ddff" strokeWidth="4" strokeLinecap="round" />
    <path d="M-35-39H-21M-5-39H9M25-39H38M-35-16H-21M-5-16H9M25-16H38" stroke="#597ba2" strokeWidth="7" strokeLinecap="round" />
    <rect x="-14" y="-47" width="30" height="23" rx="4" fill="#a9caff" />
    <path d="M-6-36L-1-31L7-40" fill="none" stroke="#142238" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </g>,
  'customer-studio': <g>
    <rect x="-58" y="-72" width="116" height="88" rx="8" fill="#213650" stroke="#a9caff" />
    <path d="M-58-53H58M-21-53V16" stroke="#658ab4" strokeWidth="3" />
    <circle cx="-40" cy="-62" r="4" fill="#93c5fd" />
    <circle cx="18" cy="-33" r="12" fill="#b8dcff" />
    <path d="M-6 2a24 20 0 0 1 48 0Z" fill="#7098c3" />
  </g>,
  'alpfa-points': <g>
    <path d="M-25-95L37-86V15L-25 6Z" fill="#263e5b" stroke="#597ba2" />
    <rect x="-33" y="-100" width="61" height="107" rx="9" fill="#142238" stroke="#a9caff" />
    <rect x="-27" y="-84" width="49" height="81" rx="3" fill="#213650" />
    <path d="M-10-92H6" stroke="#7894b5" strokeWidth="2" strokeLinecap="round" />
    <circle cx="-16" cy="-69" r="5" fill="#a9caff" />
    <path d="M-5-72H13M-5-66H7" stroke="#a9caff" strokeWidth="2" strokeLinecap="round" />
    <rect x="-20" y="-53" width="35" height="18" rx="3" fill="#3c5b7e" />
    <rect x="-20" y="-28" width="35" height="18" rx="3" fill="#344e6c" />
    <path d="M-14-46H8M-14-21H8" stroke="#c7ddff" strokeWidth="2" />
  </g>,
};

function LandscapeFrame({ children }) {
  return <div className="project-landscape" role="group" aria-label="Selected projects"><div className="landscape-map">{children}</div></div>;
}

export default function ProjectLandscape() {
  return <LandscapeFrame>
    <svg className="landscape-wires" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={WIRES} />
      <path className="landscape-pulse" d={WIRES} />
    </svg>
    {islands.map(island => <a key={island.slug} href={siteHref(`work/${island.slug}/`)} className={`landscape-piece landscape-piece--${island.slug}${island.status ? ' landscape-piece--center' : ''}`} aria-label={`${island.label}${island.status ? ', active, featured' : ''}. ${island.description}`}>
      <svg viewBox="-92 -112 184 190" aria-hidden="true" focusable="false">
        <path d="M-82 25L0-16 82 25V36L0 78-82 36Z" fill="#182437" stroke="#466487" />
        <path className="landscape-base" d="M-82 25L0-16 82 25 0 66Z" fill="#253851" stroke="#6482a6" />
        <path d="M-67 25L0-8 67 25 0 58Z" stroke="#93c5fd33" fill="none" />
        {art[island.slug]}
      </svg>
      <b className="landscape-name">{island.label}</b>
      {island.status && <> <span className="landscape-status">{island.status}</span></>}
    </a>)}
  </LandscapeFrame>;
}
