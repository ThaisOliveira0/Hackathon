import Icon from './Icon.jsx'

function StatusCard({ label, count, icon, tone }) {
  return (
    <article className={`status-card status-${tone}`}>
      <span className="status-icon"><Icon name={icon} size={19} /></span>
      <div className="status-copy">
        <span className="status-label">{label}</span>
        <strong>{String(count).padStart(2, '0')}</strong>
      </div>
      <span className="status-trend" aria-hidden="true">
        {tone === 'approved' ? <Icon name="check" size={16} /> : <Icon name="arrow-right" size={14} />}
      </span>
    </article>
  )
}

export default StatusCard
