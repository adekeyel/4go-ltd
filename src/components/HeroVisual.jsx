import { useSection } from '../content/ContentContext.jsx'

const nodes = [
  { key: 'web', x: 80, y: 100 },
  { key: 'backend', x: 80, y: 260 },
  { key: 'cloud', x: 80, y: 420 },
  { key: 'mobile', x: 480, y: 100 },
  { key: 'data', x: 480, y: 260 },
  { key: 'integrations', x: 480, y: 420 },
]

// Each path runs from the core to a node. Pulses travel along them.
const paths = [
  { d: 'M195 235 H175 V100 H130', dur: '3.6s', begin: '0s' },
  { d: 'M195 260 H130', dur: '2.4s', begin: '1.1s' },
  { d: 'M195 285 H175 V420 H130', dur: '3.6s', begin: '2.2s' },
  { d: 'M365 235 H385 V100 H430', dur: '3.6s', begin: '0.6s' },
  { d: 'M365 260 H430', dur: '2.4s', begin: '1.8s' },
  { d: 'M365 285 H385 V420 H430', dur: '3.6s', begin: '2.9s' },
]

export default function HeroVisual() {
  const t = useSection('hero_visual')
  const site = useSection('site')
  return (
    <svg
      viewBox="0 0 560 520"
      role="img"
      aria-label={`Diagram of a central ${site.name} core connected to ${nodes.map((n) => t[n.key]).join(', ')}`}
      className="h-auto w-full"
    >
      <g fill="none" stroke="#0C1220" strokeWidth="1.5" strokeLinejoin="round">
        {paths.map((p) => (
          <path key={p.d} d={p.d} opacity="0.85" />
        ))}
      </g>

      {nodes.map((n) => (
        <g key={n.key}>
          <rect x={n.x - 50} y={n.y - 22} width="100" height="44" rx="4" fill="#FFFFFF" stroke="#0C1220" strokeWidth="1.5" />
          <text
            x={n.x}
            y={n.y + 5}
            textAnchor="middle"
            fontFamily="Instrument Sans, system-ui, sans-serif"
            fontSize="14"
            fontWeight="600"
            fill="#0C1220"
          >
            {t[n.key]}
          </text>
        </g>
      ))}

      <rect x="195" y="200" width="170" height="120" rx="4" fill="#FFFFFF" stroke="#0C1220" strokeWidth="1.5" />
      <image href={site.logo} x="207" y="224.7" width="146" height="70.6" preserveAspectRatio="xMidYMid meet" />

      <g className="hero-pulses" fill="#1B4DFF">
        {paths.map((p) => (
          <circle key={p.d} r="5">
            <animateMotion path={p.d} dur={p.dur} begin={p.begin} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  )
}
