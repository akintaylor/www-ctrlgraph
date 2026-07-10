import { useState } from 'react'
import LogoMark from './LogoMark.jsx'

const LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#how', label: 'How it works' },
  { href: '#inquiry-agent', label: 'Ask CTRLgraph' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="Main" className={open ? 'menu-open' : undefined}>
      <div className="wrap">
        <a className="brand" href="#top">
          <LogoMark />
          CTRLgraph
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen(o => !o)}
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <div className="navlinks" id="navlinks">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
        <a href="#contact" className="nav-cta">Request a walkthrough</a>
      </div>
    </nav>
  )
}
