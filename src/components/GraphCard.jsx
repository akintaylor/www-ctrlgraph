// The hero's signature visual: a dependency graph that draws in once,
// then stays alive — git-diff symbols flowing outward from the tagged
// entry point on an endless loop.

const EDGES = [
  { cls: 'e1', x2: 60, y2: 55 },
  { cls: 'e2', x2: 260, y2: 50 },
  { cls: 'e3', x2: 270, y2: 150 },
  { cls: 'e4', x2: 220, y2: 205 },
  { cls: 'e5', x2: 90, y2: 200 },
  { cls: 'e6', x2: 45, y2: 150 },
]

const NODES = [
  { cls: 'n1', cx: 60, cy: 55, label: 'db.query()', lx: 18, ly: 42 },
  { cls: 'n2', cx: 260, cy: 50, label: 'retention.yaml', lx: 222, ly: 37 },
  { cls: 'n3', cx: 270, cy: 150, label: 'MAX_RETRY = 3', lx: 238, ly: 170 },
  { cls: 'n4', cx: 220, cy: 205, label: 'audit_log.write()', lx: 182, ly: 225 },
  { cls: 'n5', cx: 90, cy: 200, label: 'consent_check.sql', lx: 50, ly: 222 },
  { cls: 'n6', cx: 45, cy: 150, label: 'config.access', lx: 2, ly: 140 },
]

const DIFFS = [
  { sym: '+', kind: 'add', to: [60, 55], begin: '1.8s' },
  { sym: '++', kind: 'add', to: [260, 50], begin: '2.3s' },
  { sym: '-', kind: 'del', to: [270, 150], begin: '2.8s' },
  { sym: '+', kind: 'add', to: [220, 205], begin: '3.3s' },
  { sym: '--', kind: 'del', to: [90, 200], begin: '3.8s' },
  { sym: '+', kind: 'add', to: [45, 150], begin: '4.3s' },
]

export default function GraphCard() {
  return (
    <div className="graph-card">
      <div className="tag"><span>entry_point.py</span><span>tagged by: engineer</span></div>
      <svg
        viewBox="0 0 320 240"
        role="img"
        aria-label="Dependency graph: a tagged entry point connected to queries, configuration files, constants and logs"
      >
        {EDGES.map(e => (
          <line key={e.cls} className={`edge ${e.cls}`} x1="160" y1="120" x2={e.x2} y2={e.y2} stroke="#4c7c63" strokeWidth="1.4" />
        ))}

        {/* continuous pulse from the tagged entry point */}
        <circle className="pulse-ring" cx="160" cy="120" r="9" fill="none" stroke="#3566a8" strokeWidth="1.5" opacity="0">
          <animate attributeName="r" values="9;24" dur="2.6s" begin="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.55;0" dur="2.6s" begin="1.8s" repeatCount="indefinite" />
        </circle>

        {/* code changes (git diff style) flowing through the traced graph, staggered */}
        {DIFFS.map((d, i) => (
          <text key={i} className={`flow-dot diff-${d.kind}`} textAnchor="middle">
            {d.sym}
            <animateMotion path={`M160,120 L${d.to[0]},${d.to[1]}`} dur="2.6s" begin={d.begin} repeatCount="indefinite" />
          </text>
        ))}

        <circle className="node n0" cx="160" cy="120" r="9" fill="#3566a8" />
        <text className="node-label node-label-blue" x="172" y="118">tagged entry point</text>

        {NODES.map(n => (
          <g key={n.cls}>
            <circle className={`node ${n.cls}`} cx={n.cx} cy={n.cy} r="5.5" fill="#cfe3d7" />
            <text className="node-label" x={n.lx} y={n.ly}>{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="graph-narrative">
        <p className="nl">Control narrative — generated</p>
        <p>
          Deletion requests remove user records from primary storage, verify consent status, and log
          every action — governed by the 30-day window in{' '}
          <span style={{ fontFamily: "'Spline Sans Mono',monospace", fontSize: '0.82em' }}>retention.yaml</span>.
        </p>
      </div>
    </div>
  )
}
