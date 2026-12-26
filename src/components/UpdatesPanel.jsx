import Icon from './Icon.jsx'

function UpdatesPanel({ activities }) {
  return (
    <section className="updates-section" id="atualizacoes">
      <div className="section-heading">
        <div>
          <h2>Últimas atualizações</h2>
          <p>Fique por dentro de cada novidade</p>
        </div>
        <a className="text-link" href="#atualizacoes">
          Ver todas <Icon name="arrow-right" size={14} />
        </a>
      </div>
      <div className="updates-card">
        {activities.map((activity) => (
          <article className="activity-row" key={activity.title}>
            <span className={`activity-icon activity-${activity.tone}`}>
              <Icon name={activity.icon} size={16} />
            </span>
            <div className="activity-copy">
              <strong>{activity.title}</strong>
              <p>{activity.description}</p>
            </div>
            <time>{activity.time}</time>
          </article>
        ))}
        <a className="updates-link" href="#atualizacoes">
          Visualizar todas as atualizações <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </section>
  )
}

export default UpdatesPanel
