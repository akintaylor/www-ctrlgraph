const LAYERS = [
  {
    color: 'var(--green-mid)',
    title: 'Documentation & governance',
    body: 'Compliance and audit identify the control. Engineering tags the core function that implements it. CTRLgraph traces everything downstream from there — queries, configs, dependencies — into a living control narrative that updates itself as the code changes. The payoff is cleaner, faster audits, and a real-time answer when a regulator asks how something works.',
  },
  {
    color: 'var(--blue-deep)',
    title: 'Continuous auditing',
    body: 'Once your control narratives are live, CTRLgraph compares what the system actually does against your regulatory obligations and frameworks — continuously, not once a year. Mismatches surface on their own, before a regulator finds them first.',
  },
  {
    color: 'var(--gold)',
    title: 'Ask CTRLgraph',
    body: 'A separate, non-technical interface for business users — audit and compliance teams — to ask a question directly. CTRLgraph checks it against every control already mapped and returns one tailored answer in minutes, without looping in engineering first.',
  },
]

export default function Layers() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">What you get</p>
          <h2>Start with documentation. Grow into continuous assurance.</h2>
          <p>CTRLgraph starts with mapping and documentation, and enables continuous auditing and real-time regulatory inquiry response from there.</p>
        </div>
        <div className="layer-list">
          {LAYERS.map(l => (
            <div className="layer-row" style={{ borderLeftColor: l.color }} key={l.title}>
              <div><h3>{l.title}</h3></div>
              <p>{l.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
