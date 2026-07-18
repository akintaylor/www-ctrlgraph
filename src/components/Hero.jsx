import GraphCard from './GraphCard.jsx'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Auditability &amp; governance for software companies</p>
          <h1>Making software <em>audit and explain itself.</em></h1>
          <p className="lead">
            Tag the function that runs a control — <code>process_refund()</code>,{' '}
            <code>consent_check()</code> — and CTRLgraph traces every dependency behind it into
            plain english explanation your auditors, regulators, or other business users can understand. Staying
            current as the code changes.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Request a walkthrough</a>
            <a href="#how" className="btn btn-ghost">See how it works</a>
          </div>
        </div>
        <GraphCard />
      </div>
    </header>
  )
}
