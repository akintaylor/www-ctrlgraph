export default function Cost() {
  return (
    <section className="band-paper">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Why it matters, in dollars</p>
          <h2>Compliance already has a cost. So does getting it wrong.</h2>
          <p>Most organizations only budget for one side of this. Both are real, and both are largely invisible until someone measures them.</p>
        </div>
        <div className="cost-grid">
          <div className="cost-card cost-compliance">
            <div className="eyebrow" style={{ marginBottom: 8 }}>Cost of compliance</div>
            <div className="figure">$5.47M</div>
            <p className="figure-note">average annual cost of compliance, per organization<sup>1</sup></p>
            <p className="detail">
              Engineering hours pulled away from product work to support an audit or answer a
              regulatory inquiry. Internal audit hours spent testing and mapping controls by hand,
              every cycle, from scratch — some large organizations spend as much as $10,000 per
              employee a year just maintaining compliance programs<sup>2</sup>.
            </p>
          </div>
          <div className="cost-card cost-noncompliance">
            <div className="eyebrow" style={{ marginBottom: 8 }}>Cost of noncompliance</div>
            <div className="figure">$14.82M</div>
            <p className="figure-note">average annual cost of noncompliance — 2.71× the cost of compliance<sup>1</sup></p>
            <p className="detail">
              A mismatch between what a regulation requires and what the system actually does —
              found by a regulator instead of by you. Fines, remediation, lost productivity, and
              reputational damage follow.
            </p>
          </div>
        </div>
        <p className="footnote">
          <sup>1</sup> Ponemon Institute / Globalscape, <em>The True Cost of Compliance</em>.{' '}
          <sup>2</sup> Competitive Enterprise Institute, cited via industry compliance-cost
          research. Figures are industry benchmarks, not CTRLgraph customer data — worth swapping
          in your own once you have them.
        </p>
      </div>
    </section>
  )
}
