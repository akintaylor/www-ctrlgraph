const FOUNDERS = [
  {
    initials: 'AO',
    color: 'var(--blue-deep)',
    name: 'Aly Olutimilehin',
    role: 'Co-founder — Compliance & Audit',
    bio: "Aly has spent close to a decade on every side of the audit table — as an external auditor, leading a company through its first readiness effort, and most recently owning a major platform's regulatory audit program from the inside. Few people have sat in that many seats of the same process: the one asking for evidence, the one producing it, and the one accountable for the outcome. That's exactly why she knows where it breaks, and what it actually takes to fix it.",
    tags: ['SOX 404', 'SOC reporting', 'DSA', 'COSO', 'NIST', 'ISO'],
  },
  {
    initials: 'AT',
    color: 'var(--green-mid)',
    name: 'Akin Taylor',
    role: 'Co-founder — Engineering',
    bio: "Akin builds the infrastructure other engineers build on top of — distributed systems and machine learning platforms designed to hold up under real, live scale. That's the same discipline behind CTRLgraph's tracing engine: infrastructure trustworthy enough to run continuously against a codebase that never stops changing.",
    tags: ['Distributed systems', 'ML infrastructure', 'Early-stage scaling'],
  },
]

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">About us</p>
          <h2>Built by people who understand the problem from both sides</h2>
          <p>Aly has lived it through a compliance and audit lens; Akin has lived it through an engineering lens.</p>
        </div>
        <div className="founders">
          {FOUNDERS.map(f => (
            <div className="founder-card" key={f.initials}>
              <div className="founder-avatar" style={{ background: f.color }} aria-hidden="true">{f.initials}</div>
              <h3>{f.name}</h3>
              <div className="founder-role">{f.role}</div>
              <p className="bio">{f.bio}</p>
              <div className="founder-tags">
                {f.tags.map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
