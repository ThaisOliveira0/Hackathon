import Icon from './Icon.jsx'

function RequestCard({ request, onDetails }) {
  return (
    <article className="request-card">
      <span className={`request-icon request-icon-${request.tone}`}>
        <Icon name={request.icon} size={21} />
      </span>
      <div className="request-info">
        <div className="request-title-row">
          <h3>{request.title}</h3>
          <span className="request-status"><span />{request.status}</span>
        </div>
        <p>{request.description}</p>
        <strong className="request-amount">{request.amount}</strong>
      </div>
      <div className="request-progress">
        <div className="progress-track" aria-label={`${request.progress}% concluído`}>
          <span style={{ width: `${request.progress}%` }} />
        </div>
        <span>{request.progressLabel}</span>
      </div>
      <button className="outline-button" onClick={onDetails}>
        Ver detalhes <Icon name="arrow-right" size={14} />
      </button>
    </article>
  )
}

export default RequestCard
