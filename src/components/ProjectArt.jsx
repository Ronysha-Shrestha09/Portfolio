/* Small custom illustration for each project card. */

const mono = 'JetBrains Mono, monospace';

function LawConnect() {
  return (
    <svg viewBox="0 0 240 180" fill="none">
      <rect x="20" y="20" width="200" height="140" rx="14" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <rect x="20" y="20" width="200" height="26" rx="14" fill="var(--navy)" />
      <rect x="20" y="34" width="200" height="12" fill="var(--navy)" />
      <circle cx="36" cy="33" r="4" fill="#ff7a66" />
      <circle cx="50" cy="33" r="4" fill="#f5c96a" />
      <circle cx="64" cy="33" r="4" fill="#28c840" />
      {/* scales of justice */}
      <g transform="translate(62 62)" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 4v56M12 60h32M6 14h44" />
        <path d="M6 14l-8 20h16zM50 14l-8 20h16z" fill="var(--accent-soft)" />
        <circle cx="28" cy="6" r="3" fill="var(--accent)" />
      </g>
      {/* chat bubble + calendar */}
      <rect x="140" y="62" width="62" height="34" rx="8" fill="var(--accent-soft)" />
      <rect x="150" y="72" width="40" height="5" rx="2.5" fill="var(--accent)" />
      <rect x="150" y="82" width="26" height="5" rx="2.5" fill="var(--accent)" opacity=".55" />
      <rect x="140" y="106" width="62" height="40" rx="8" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="2" />
      <path d="M140 118h62" stroke="var(--border)" strokeWidth="2" />
      <circle cx="156" cy="130" r="3.5" fill="var(--muted)" />
      <circle cx="171" cy="130" r="3.5" fill="var(--accent)" />
      <circle cx="186" cy="130" r="3.5" fill="var(--muted)" />
    </svg>
  );
}

function Nepse() {
  return (
    <svg viewBox="0 0 240 180" fill="none">
      {/* source / scraper */}
      <rect x="14" y="40" width="62" height="44" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <path d="M24 72l10-10 8 6 12-14 12 8" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="14" y="98" width="62" height="40" rx="10" fill="var(--accent-soft)" />
      <text x="45" y="122" textAnchor="middle" fontFamily={mono} fontSize="10" fill="var(--accent-text)">{'{ json }'}</text>
      <path d="M45 84v14" stroke="var(--muted)" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M80 118h22M96 112l6 6-6 6" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* generated market graphic */}
      <rect x="110" y="18" width="116" height="146" rx="12" fill="var(--navy)" />
      <rect x="122" y="30" width="50" height="6" rx="3" fill="#fff" opacity=".85" />
      <rect x="122" y="42" width="34" height="4" rx="2" fill="#fff" opacity=".4" />
      <path d="M122 88l18-14 14 8 18-20 16 6 14-12" stroke="#9be29b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="122" y="104" width="44" height="6" rx="3" fill="#9be29b" opacity=".8" />
      <rect x="122" y="116" width="44" height="4" rx="2" fill="#fff" opacity=".3" />
      <rect x="122" y="125" width="44" height="4" rx="2" fill="#fff" opacity=".3" />
      <rect x="172" y="104" width="44" height="6" rx="3" fill="#ff7a66" opacity=".9" />
      <rect x="172" y="116" width="44" height="4" rx="2" fill="#fff" opacity=".3" />
      <rect x="172" y="125" width="44" height="4" rx="2" fill="#fff" opacity=".3" />
      <rect x="122" y="142" width="40" height="12" rx="6" fill="#ff7a66" />
      <text x="142" y="151" textAnchor="middle" fontFamily={mono} fontSize="7" fill="#fff">PNG</text>
    </svg>
  );
}

function FruitLens() {
  const bars = [
    { label: 'peach', y: 52, w: 62, top: true },
    { label: 'mango', y: 80, w: 14 },
    { label: 'cherry', y: 108, w: 8 },
    { label: 'grape', y: 136, w: 5 },
  ];
  return (
    <svg viewBox="0 0 240 180" fill="none">
      {/* image tile with fruit */}
      <rect x="18" y="38" width="96" height="96" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <circle cx="66" cy="92" r="24" fill="#f5a35c" />
      <path d="M66 68c0-8 4-12 10-14" stroke="#4a8f4a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="78" cy="62" rx="9" ry="5" fill="#5fb35f" transform="rotate(-25 78 62)" />
      <circle cx="58" cy="84" r="5" fill="#fff" opacity=".35" />
      {/* scan brackets */}
      <path d="M26 54v-8h8M106 54v-8h-8M26 118v8h8M106 118v8h-8" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M124 86h18M136 80l6 6-6 6" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* prediction bars */}
      <g fontFamily={mono} fontSize="8" fill="var(--muted)">
        {bars.map((b) => (
          <g key={b.label}>
            <text x="152" y={b.y}>{b.label}</text>
            <rect x="152" y={b.y + 4} width="70" height="7" rx="3.5" fill="var(--surface-2)" />
            <rect
              x="152"
              y={b.y + 4}
              width={b.w}
              height="7"
              rx="3.5"
              fill={b.top ? 'var(--accent)' : 'var(--muted)'}
              opacity={b.top ? 1 : 0.5}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

function NewsTagger() {
  return (
    <svg viewBox="0 0 240 180" fill="none">
      {/* headline card */}
      <rect x="18" y="30" width="110" height="120" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
      <rect x="32" y="46" width="60" height="8" rx="4" fill="var(--text)" opacity=".8" />
      <rect x="32" y="62" width="82" height="5" rx="2.5" fill="var(--muted)" opacity=".5" />
      <rect x="32" y="73" width="74" height="5" rx="2.5" fill="var(--muted)" opacity=".5" />
      <rect x="32" y="90" width="60" height="8" rx="4" fill="var(--text)" opacity=".8" />
      <rect x="32" y="106" width="82" height="5" rx="2.5" fill="var(--muted)" opacity=".5" />
      <rect x="32" y="117" width="54" height="5" rx="2.5" fill="var(--muted)" opacity=".5" />
      {/* LSTM cells */}
      <g stroke="var(--accent)" strokeWidth="2.5">
        <rect x="142" y="76" width="22" height="22" rx="6" fill="var(--accent-soft)" />
        <rect x="174" y="76" width="22" height="22" rx="6" fill="var(--accent-soft)" />
        <rect x="206" y="76" width="22" height="22" rx="6" fill="var(--accent-soft)" />
        <path d="M164 87h10M196 87h10" strokeLinecap="round" />
      </g>
      <path d="M128 87h14" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" />
      {/* category pills */}
      <rect x="142" y="40" width="40" height="16" rx="8" fill="var(--accent)" />
      <rect x="188" y="40" width="40" height="16" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
      <rect x="142" y="118" width="40" height="16" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
      <rect x="188" y="118" width="40" height="16" rx="8" fill="var(--surface-2)" stroke="var(--border)" />
      <path d="M217 76V60" stroke="var(--muted)" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

function Aurelix() {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 240 180" fill="none">
      {/* browser frame */}
      <rect x="14" y="20" width="212" height="140" rx="14" fill="var(--navy)" />
      <circle cx="30" cy="34" r="3.5" fill="#ff7a66" />
      <circle cx="42" cy="34" r="3.5" fill="#f5c96a" />
      <circle cx="54" cy="34" r="3.5" fill="#28c840" />
      {/* hero copy */}
      <text x="30" y="72" fontFamily={mono} fontSize="11" letterSpacing="2.5" fill="#d9b46a">AURELIX</text>
      <rect x="30" y="82" width="64" height="5" rx="2.5" fill="#fff" opacity=".55" />
      <rect x="30" y="93" width="48" height="5" rx="2.5" fill="#fff" opacity=".3" />
      <rect x="30" y="112" width="44" height="14" rx="7" fill="#d9b46a" />
      {/* watch */}
      <g transform="translate(166 92)">
        <rect x="-13" y="-62" width="26" height="28" rx="5" fill="#2a3b63" />
        <rect x="-13" y="34" width="26" height="28" rx="5" fill="#2a3b63" />
        <rect x="35" y="-5" width="7" height="10" rx="2" fill="#d9b46a" />
        <circle r="40" fill="#d9b46a" />
        <circle r="34" fill="#0b1222" />
        <circle r="34" stroke="#d9b46a" strokeWidth="1" opacity=".35" />
        {ticks.map((a) => (
          <line
            key={a}
            x1="0" y1="-29" x2="0" y2={a % 90 === 0 ? -23 : -26}
            stroke="#d9b46a" strokeWidth={a % 90 === 0 ? 2.2 : 1.2} strokeLinecap="round"
            transform={`rotate(${a})`}
          />
        ))}
        <line x1="0" y1="0" x2="0" y2="-17" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-50)" />
        <line x1="0" y1="0" x2="0" y2="-24" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" transform="rotate(60)" />
        <line x1="0" y1="4" x2="0" y2="-26" stroke="#ff7a66" strokeWidth="1" strokeLinecap="round" transform="rotate(150)" />
        <circle r="2.5" fill="#d9b46a" />
      </g>
    </svg>
  );
}

const ART = { lawconnect: LawConnect, nepse: Nepse, aurelix: Aurelix, fruitlens: FruitLens, newstagger: NewsTagger };

export default function ProjectArt({ name }) {
  const Art = ART[name];
  return <div className="project-art" aria-hidden="true">{Art ? <Art /> : null}</div>;
}
