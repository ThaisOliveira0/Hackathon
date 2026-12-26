import { useState } from 'react'
import Icon from './Icon.jsx'
import ClientLayout from './ClientLayout.jsx'
import StatusCard from './StatusCard.jsx'
import RequestCard from './RequestCard.jsx'
import UpdatesPanel from './UpdatesPanel.jsx'
import { activities, requestSummary, statuses } from '../data/dashboard.js'

function Dashboard({ userName, onLogout }) {
  const [selectedRequest, setSelectedRequest] = useState(null)
  const firstName = userName.split(' ')[0]

  return (
    <ClientLayout
      userName={userName}
      onLogout={onLogout}
      activeRoute="dashboard"
    >
      <section className="welcome-row">
        <div>
          <p className="eyebrow">VISÃO GERAL DA SUA CONTA</p>
          <h1>Olá, {firstName}! <span aria-hidden="true"></span></h1>
          <p className="welcome-copy">
            Acompanhe suas solicitações e encontre novas oportunidades de crédito.
          </p>
        </div>
        <a className="help-button" href="/products">
          <Icon name="help" size={18} />
          Conheça nossos produtos
        </a>
      </section>

      <section className="credit-banner" id="simular">
        <div className="banner-copy">
          <span className="banner-kicker">CRÉDITO DO SEU JEITO</span>
          <h2>Realize seus planos com a gente</h2>
          <p>Simule agora e descubra as condições disponíveis para você.</p>
          <a className="banner-link" href="/simulator">
            Simular crédito <Icon name="arrow-right" size={18} />
          </a>
        </div>
        <div className="banner-art" aria-hidden="true">
          <span className="mountain mountain-back" />
          <span className="mountain mountain-front" />
          <span className="mountain-glow" />
        </div>
        <span className="banner-sparkle sparkle-one" aria-hidden="true">✦</span>
        <span className="banner-sparkle sparkle-two" aria-hidden="true">✧</span>
      </section>

      <section className="summary-section" id="resumo">
        <div className="section-heading">
          <div>
            <h2>Resumo das solicitações</h2>
            <p>Acompanhe o status dos seus pedidos</p>
          </div>
          <a className="text-link" href="/requests">
            Ver todas <Icon name="arrow-right" size={16} />
          </a>
        </div>
        <div className="status-grid">
          {statuses.map((status) => (
            <StatusCard key={status.label} {...status} />
          ))}
        </div>
      </section>

      <section className="requests-section" id="solicitacoes">
        <div className="section-heading">
          <div>
            <h2>Solicitações em andamento</h2>
            <p>Veja como estão avançando</p>
          </div>
          <a className="text-link" href="/requests">
            Histórico completo <Icon name="arrow-right" size={16} />
          </a>
        </div>
        <div className="request-list">
          {requestSummary.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              onDetails={() => setSelectedRequest(request)}
            />
          ))}
        </div>
      </section>

      <UpdatesPanel activities={activities} />
      <footer className="dashboard-footer">
        <span>Libera.ai <span className="footer-dot">·</span> Crédito mais simples para você.</span>
        <span>Seus dados estão protegidos <Icon name="shield" size={16} /></span>
      </footer>

      {selectedRequest && (
        <div className="dialog-backdrop" role="presentation" onClick={() => setSelectedRequest(null)}>
          <section
            className="request-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="request-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="dialog-close icon-button"
              onClick={() => setSelectedRequest(null)}
              aria-label="Fechar detalhes"
            >
              <Icon name="close" size={20} />
            </button>
            <span className="dialog-icon"><Icon name={selectedRequest.icon} size={24} /></span>
            <p className="eyebrow">SOLICITAÇÃO {selectedRequest.id}</p>
            <h2 id="request-dialog-title">{selectedRequest.title}</h2>
            <p className="dialog-copy">
              Sua solicitação está em análise. Você receberá uma atualização assim
              que houver novidades.
            </p>
            <div className="dialog-detail">
              <span>Valor solicitado</span>
              <strong>{selectedRequest.amount}</strong>
            </div>
            <div className="dialog-detail">
              <span>Etapa atual</span>
              <strong>{selectedRequest.progressLabel}</strong>
            </div>
            <button className="primary-button dialog-action" onClick={() => setSelectedRequest(null)}>
              Entendi
            </button>
          </section>
        </div>
      )}
    </ClientLayout>
  )
}

export default Dashboard
