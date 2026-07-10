import LogoMark from './LogoMark.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-brand">
          <LogoMark size={20} />
          CTRLgraph
        </div>
        <div className="fine-block" style={{ textAlign: 'right' }}>
          <p className="fine" style={{ margin: 0 }}>The auditability and governance layer for modern software companies.</p>
          <p className="fine" style={{ margin: '4px 0 0' }}>© 2026 CTRLgraph. Mockup for internal review — not yet published.</p>
        </div>
      </div>
    </footer>
  )
}
