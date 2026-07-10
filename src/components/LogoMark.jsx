export default function LogoMark({ size = 30 }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" width={size} height={size} aria-hidden="true">
      <circle cx="20" cy="20" r="4.2" fill="#14315c" />
      <circle cx="8" cy="10" r="3" fill="#1d5c41" />
      <circle cx="32" cy="9" r="3" fill="#1d5c41" />
      <circle cx="34" cy="30" r="3" fill="#1d5c41" />
      <circle cx="6" cy="30" r="3" fill="#1d5c41" />
      <line x1="20" y1="20" x2="8" y2="10" stroke="#1d5c41" strokeWidth="1.6" />
      <line x1="20" y1="20" x2="32" y2="9" stroke="#1d5c41" strokeWidth="1.6" />
      <line x1="20" y1="20" x2="34" y2="30" stroke="#1d5c41" strokeWidth="1.6" />
      <line x1="20" y1="20" x2="6" y2="30" stroke="#1d5c41" strokeWidth="1.6" />
    </svg>
  )
}
