const STEPS = [
  {
    num: '01',
    title: 'Tag the core functions',
    body: <>Compliance has already defined the control — from the control library, or from a live regulatory inquiry. An engineer tags only the core functions that actually implement it — <code>process_refund()</code>, <code>consent_check()</code> — nothing more. Nothing else changes about how they work.</>,
  },
  {
    num: '02',
    title: 'CTRLgraph traces the rest',
    body: 'It follows every dependency out from that point — queries, configuration files, constants, downstream services — and builds the map without anyone writing it by hand.',
  },
  {
    num: '03',
    title: 'Get a plain english explanation',
    body: 'Each control comes with a narrative your compliance team, auditor, or regulator can actually read — mapped to the frameworks you already report against.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="band-paper">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>Three steps, then it maintains itself</h2>
        </div>
        <div className="steps">
          {STEPS.map(s => (
            <div className="step" key={s.num}>
              <div className="step-num" aria-hidden="true">{s.num}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
