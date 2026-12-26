function Brand({ className = '', href = '#dashboard' }) {
  return (
    <a className={`brand ${className}`} href={href} aria-label="Libera.ai">
      <img className="brand-wordmark" src="/logoTexto.png" alt="Libera.ai" />
      <img className="brand-icon" src="/logo.png" alt="" aria-hidden="true" />
    </a>
  )
}

export default Brand
