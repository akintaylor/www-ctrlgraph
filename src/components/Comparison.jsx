const ROWS = [
  { q: 'Who wrote this explanation?', manual: { text: 'An engineer, from memory, weeks after the fact' }, ctrl: 'Traced directly from the code' },
  { q: 'Is it still accurate today?', manual: { text: 'Only if someone remembered to update it', cross: true }, ctrl: 'Re-mapped as the code changes' },
  { q: 'Can I see the underlying logic?', manual: { text: 'Usually not without another engineering request', cross: true }, ctrl: 'Linked to the exact functions and queries' },
  { q: 'Does it map to our frameworks?', manual: { text: 'Depends on who built the spreadsheet' }, ctrl: 'SOX 404, SOC, DSA, COSO, NIST, ISO' },
  { q: 'Can legal answer a regulator directly?', manual: { text: 'Only after engineering is looped in', cross: true }, ctrl: 'Draft response in minutes, matched to existing controls' },
]

export default function Comparison() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Where it fits</p>
          <h2>Built for the handoff between engineering and compliance</h2>
          <p>Not a replacement for your audit process — the layer that keeps the evidence underneath it honest.</p>
        </div>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Comparison of manual evidence gathering and CTRLgraph">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Question auditors ask</th>
                <th scope="col">Manual evidence gathering</th>
                <th scope="col">CTRLgraph</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(r => (
                <tr key={r.q}>
                  <td>{r.q}</td>
                  <td className={r.manual.cross ? 'cross' : undefined}>{r.manual.text}</td>
                  <td className="check">{r.ctrl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="scroll-hint">← Swipe to see the full table →</p>
      </div>
    </section>
  )
}
