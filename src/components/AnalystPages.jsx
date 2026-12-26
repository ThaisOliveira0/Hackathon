import { useMemo, useState } from 'react'
import AnalystLayout from './AnalystLayout.jsx'
import Icon from './Icon.jsx'
import { analystRequests, auditEvents } from '../data/analyst.js'

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const statuses = ['Em análise', 'Aguardando documentos', 'Aprovada', 'Reprovada']
const riskLevels = ['Baixo', 'Médio', 'Alto']
const modalities = [...new Set(analystRequests.map((request) => request.modality))]

function PageTitle({ eyebrow, title, description, action }) {
  return (
    <div className="analyst-page-title">
      <div>
        <p>{eyebrow}</p>
        <h1>{title}</h1>
        <span>{description}</span>
      </div>
      {action}
    </div>
  )
}

function MetricCard({ label, value, caption, icon, tone }) {
  return (
    <article className={`analyst-metric metric-${tone}`}>
      <span className="metric-icon"><Icon name={icon} size={22} /></span>
      <span className="metric-label">{label}</span>
      <strong>{value}</strong>
      <small>{caption}</small>
    </article>
  )
}

function StatusPill({ status }) {
  const tone = status === 'Aprovada'
    ? 'approved'
    : status === 'Reprovada'
      ? 'rejected'
      : status === 'Aguardando documentos'
        ? 'waiting'
        : status === 'Em proposta'
          ? 'proposal'
          : 'analysis'

  return <span className={`analyst-status status-${tone}`}><i />{status}</span>
}

function RiskPill({ risk }) {
  return <span className={`risk-pill risk-${risk.toLowerCase()}`}>{risk}</span>
}

export function AnalystDashboard({ analystName, onLogout }) {
  const total = analystRequests.length
  const approved = analystRequests.filter((request) => request.status === 'Aprovada').length
  const rejected = analystRequests.filter((request) => request.status === 'Reprovada').length
  const approvalRate = Math.round((approved / total) * 100)
  const modalityCounts = modalities.map((modality) => ({
    label: modality,
    count: analystRequests.filter((request) => request.modality === modality).length,
  }))
  const maxModalityCount = Math.max(...modalityCounts.map((item) => item.count))
  const outcomeCounts = [
    { label: 'Aprovadas', count: approved, tone: 'approved' },
    { label: 'Em análise', count: analystRequests.filter((request) => request.status === 'Em análise').length, tone: 'analysis' },
    { label: 'Aguardando documentos', count: analystRequests.filter((request) => request.status === 'Aguardando documentos').length, tone: 'waiting' },
    { label: 'Reprovadas', count: rejected, tone: 'rejected' },
  ]

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="dashboard">
      <PageTitle
        eyebrow="VISÃO GERAL DA OPERAÇÃO"
        title={`Olá, ${analystName.split(' ')[0]}!`}
        description="Acompanhe o desempenho e a fila de análise de crédito."
        action={<a className="analyst-primary-link" href="/analyst/requests"><Icon name="file" size={18} />Ver solicitações</a>}
      />

      <section className="analyst-metrics-grid" aria-label="Indicadores das solicitações">
        <MetricCard label="Total de solicitações" value={total} caption="Na base demonstrativa" icon="file" tone="blue" />
        <MetricCard label="Total aprovado" value={approved} caption={`${approvalRate}% do total`} icon="check" tone="green" />
        <MetricCard label="Total reprovado" value={rejected} caption="Após análise de crédito" icon="close" tone="red" />
        <MetricCard label="Taxa de aprovação" value={`${approvalRate}%`} caption="Aprovadas sobre o total" icon="chart" tone="violet" />
      </section>

      <section className="analyst-chart-grid">
        <article className="analyst-panel chart-panel">
          <div className="analyst-panel-heading">
            <div><h2>Solicitações por modalidade</h2><p>Distribuição da carteira de demonstração</p></div>
            <span className="panel-icon"><Icon name="chart" size={19} /></span>
          </div>
          <div className="modality-chart">
            {modalityCounts.map((item) => (
              <div className="modality-row" key={item.label}>
                <div className="modality-label"><span>{item.label}</span><strong>{item.count}</strong></div>
                <div className="modality-track"><span style={{ width: `${(item.count / maxModalityCount) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </article>

        <article className="analyst-panel chart-panel">
          <div className="analyst-panel-heading">
            <div><h2>Visão por status</h2><p>Distribuição dos pedidos</p></div>
            <span className="panel-icon"><Icon name="activity" size={19} /></span>
          </div>
          <div className="outcome-list">
            {outcomeCounts.map((item) => (
              <div className="outcome-row" key={item.label}>
                <span className={`outcome-dot outcome-${item.tone}`} />
                <span>{item.label}</span><strong>{item.count}</strong>
              </div>
            ))}
          </div>
          <div className="analysis-time-card">
            <span><Icon name="clock" size={19} />Tempo médio de análise</span>
            <strong>2,4 dias</strong>
          </div>
        </article>
      </section>

      <section className="analyst-panel recent-requests">
        <div className="analyst-panel-heading">
          <div><h2>Solicitações recentes</h2><p>Pedidos que precisam de acompanhamento</p></div>
          <a className="analyst-text-link" href="/analyst/requests">Ver todas <Icon name="arrow-right" size={16} /></a>
        </div>
        <div className="analyst-table">
          <div className="analyst-table-head analyst-request-grid"><span>Solicitação</span><span>Modalidade</span><span>Valor</span><span>Risco</span><span>Status</span><span>Analista</span></div>
          {analystRequests.slice(0, 3).map((request) => (
            <a className="analyst-table-row analyst-request-grid" href={`/analyst/requests/${request.id}`} key={request.id}>
              <strong>#{request.id}<small>{request.client}</small></strong>
              <span>{request.modality}</span>
              <strong>{currency.format(request.amount)}</strong>
              <RiskPill risk={request.risk} />
              <StatusPill status={request.status} />
              <span>{request.analyst}</span>
            </a>
          ))}
        </div>
      </section>
    </AnalystLayout>
  )
}

export function AnalystRequestsPage({ analystName, onLogout }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [risk, setRisk] = useState('')
  const [modality, setModality] = useState('')
  const [minAmount, setMinAmount] = useState('')
  const [maxAmount, setMaxAmount] = useState('')

  const visibleRequests = useMemo(() => analystRequests.filter((request) => {
    const searchText = `${request.id} ${request.client} ${request.cpf}`.toLowerCase()
    return (!query || searchText.includes(query.toLowerCase()))
      && (!status || request.status === status)
      && (!risk || request.risk === risk)
      && (!modality || request.modality === modality)
      && (!minAmount || request.amount >= Number(minAmount))
      && (!maxAmount || request.amount <= Number(maxAmount))
  }), [query, status, risk, modality, minAmount, maxAmount])

  function clearFilters() {
    setQuery('')
    setStatus('')
    setRisk('')
    setModality('')
    setMinAmount('')
    setMaxAmount('')
  }

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="requests">
      <PageTitle
        eyebrow="FILA DE CRÉDITO"
        title="Gestão de solicitações"
        description="Pesquise, filtre e acompanhe os pedidos da carteira."
      />

      <section className="analyst-panel filter-panel">
        <div className="analyst-panel-heading">
          <div><h2>Filtros</h2><p>{visibleRequests.length} de {analystRequests.length} solicitações</p></div>
          <button className="analyst-clear-filters" type="button" onClick={clearFilters}>Limpar filtros</button>
        </div>
        <label className="analyst-search">
          <Icon name="search" size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por cliente, CPF ou número" />
        </label>
        <div className="analyst-filter-grid">
          <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">Todos os status</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Risco</span><select value={risk} onChange={(event) => setRisk(event.target.value)}><option value="">Todos os níveis</option>{riskLevels.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Modalidade</span><select value={modality} onChange={(event) => setModality(event.target.value)}><option value="">Todas</option>{modalities.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Valor mínimo</span><input type="number" min="0" value={minAmount} onChange={(event) => setMinAmount(event.target.value)} placeholder="R$ 0" /></label>
          <label><span>Valor máximo</span><input type="number" min="0" value={maxAmount} onChange={(event) => setMaxAmount(event.target.value)} placeholder="Sem limite" /></label>
        </div>
      </section>

      <section className="analyst-panel analyst-list-panel">
        <div className="analyst-table">
          <div className="analyst-table-head analyst-request-grid"><span>Solicitação</span><span>Modalidade</span><span>Valor</span><span>Risco</span><span>Status</span><span>Analista responsável</span><span /></div>
          {visibleRequests.map((request) => (
            <article className="analyst-table-row analyst-request-grid" key={request.id}>
              <strong data-label="Solicitação">#{request.id}<small>{request.client}</small></strong>
              <span data-label="Modalidade">{request.modality}</span>
              <strong data-label="Valor">{currency.format(request.amount)}</strong>
              <span data-label="Risco"><RiskPill risk={request.risk} /></span>
              <span data-label="Status"><StatusPill status={request.status} /></span>
              <span data-label="Analista responsável">{request.analyst}</span>
              <a className="analyst-row-action" href={`/analyst/requests/${request.id}`} aria-label={`Analisar solicitação ${request.id}`}><Icon name="arrow-right" size={19} /></a>
            </article>
          ))}
          {visibleRequests.length === 0 && <p className="analyst-empty-state">Nenhuma solicitação encontrada. Ajuste os filtros e tente novamente.</p>}
        </div>
      </section>
    </AnalystLayout>
  )
}

export function AnalystRequestDetailsPage({ analystName, onLogout, requestId }) {
  const source = analystRequests.find((item) => item.id === requestId)
  const [request, setRequest] = useState(source)
  const [comment, setComment] = useState('')
  const [notice, setNotice] = useState('')
  const [showDocumentRequest, setShowDocumentRequest] = useState(false)
  const [documentMessage, setDocumentMessage] = useState('')
  const [confirmReject, setConfirmReject] = useState(false)

  if (!request) {
    return (
      <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="detail">
        <section className="analyst-panel analyst-empty-state"><h1>Solicitação não encontrada</h1><a className="analyst-text-link" href="/analyst/requests">Voltar à gestão de solicitações</a></section>
      </AnalystLayout>
    )
  }

  function addComment(event) {
    event.preventDefault()
    const text = comment.trim()
    if (!text) return
    setRequest((current) => ({
      ...current,
      comments: [...current.comments, { author: analystName, date: 'Agora', text }],
    }))
    setComment('')
    setNotice('Comentário adicionado nesta demonstração.')
  }

  function submitDocumentRequest(event) {
    event.preventDefault()
    setRequest((current) => ({ ...current, status: 'Aguardando documentos' }))
    setShowDocumentRequest(false)
    setNotice(`Pedido de documento registrado nesta demonstração: ${documentMessage}`)
    setDocumentMessage('')
  }

  function rejectRequest() {
    setRequest((current) => ({ ...current, status: 'Reprovada' }))
    setConfirmReject(false)
    setNotice('Status atualizado localmente para Reprovada.')
  }

  const canAnalyze = request.status === 'Em análise' || request.status === 'Aguardando documentos'

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="detail">
      <a className="analyst-back-link" href="/analyst/requests"><Icon name="arrow-right" className="back-arrow" size={17} />Voltar para solicitações</a>
      <PageTitle
        eyebrow="ANÁLISE DE CRÉDITO"
        title={`Solicitação #${request.id}`}
        description={`${request.client} · Recebida em ${request.submittedAt}`}
        action={<StatusPill status={request.status} />}
      />

      <div className="analyst-detail-grid">
        <div className="analyst-detail-main">
          <section className="analyst-panel">
            <div className="analyst-panel-heading"><div><h2>Dados do cliente</h2><p>Informações cadastrais do solicitante</p></div><span className="panel-icon"><Icon name="user" size={20} /></span></div>
            <dl className="analyst-data-grid">
              <div><dt>Nome completo</dt><dd>{request.client}</dd></div>
              <div><dt>CPF</dt><dd>{request.cpf}</dd></div>
              <div><dt>E-mail</dt><dd>{request.email}</dd></div>
              <div><dt>Telefone</dt><dd>{request.phone}</dd></div>
            </dl>
          </section>

          <section className="analyst-panel">
            <div className="analyst-panel-heading"><div><h2>Dados financeiros</h2><p>Valores informados na solicitação</p></div><span className="panel-icon"><Icon name="chart" size={20} /></span></div>
            <dl className="analyst-data-grid">
              <div><dt>Renda mensal</dt><dd>{currency.format(request.monthlyIncome)}</dd></div>
              <div><dt>Comprometimento mensal</dt><dd>{currency.format(request.monthlyDebt)}</dd></div>
              <div><dt>Vínculo profissional</dt><dd>{request.employment}</dd></div>
              <div><dt>Finalidade</dt><dd>{request.purpose}</dd></div>
            </dl>
          </section>

          <section className="analyst-panel">
            <div className="analyst-panel-heading"><div><h2>Documentos anexados</h2><p>Confira os arquivos recebidos</p></div><span className="panel-icon"><Icon name="file" size={20} /></span></div>
            <div className="analyst-document-list">
              {request.documents.map((document) => (
                <div className="analyst-document-row" key={document.name}>
                  <span className="document-file-icon"><Icon name="file" size={19} /></span>
                  <strong>{document.name}</strong>
                  <span className={`document-state document-${document.tone}`}><i />{document.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="analyst-panel">
            <div className="analyst-panel-heading"><div><h2>Comentários da análise</h2><p>Registro interno da equipe</p></div><span className="panel-icon"><Icon name="message" size={20} /></span></div>
            <div className="analyst-comment-list">
              {request.comments.map((item, index) => (
                <article className="analyst-comment" key={`${item.author}-${item.date}-${index}`}>
                  <span className="analyst-comment-avatar">{item.author.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
                  <div><div><strong>{item.author}</strong><time>{item.date}</time></div><p>{item.text}</p></div>
                </article>
              ))}
            </div>
            <form className="analyst-comment-form" onSubmit={addComment}>
              <label className="sr-only" htmlFor="analyst-comment">Adicionar comentário interno</label>
              <textarea id="analyst-comment" rows="3" maxLength="500" required value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Adicionar comentário interno..." />
              <button className="analyst-secondary-button" type="submit">Adicionar comentário <Icon name="arrow-right" size={17} /></button>
            </form>
          </section>
        </div>

        <aside className="analyst-detail-aside">
          <section className="analyst-panel risk-panel">
            <div className="analyst-panel-heading"><div><h2>Classificação de risco</h2><p>Resultado da avaliação demonstrativa</p></div></div>
            <div className={`risk-score risk-score-${request.risk.toLowerCase()}`}><strong>{request.score}</strong><span>Score</span></div>
            <RiskPill risk={request.risk} />
            <div className="risk-meter"><span style={{ width: `${Math.min(request.score / 8.5, 100)}%` }} /></div>
            <div className="risk-meter-labels"><span>Risco alto</span><span>Risco baixo</span></div>
            <p className="risk-disclaimer">Classificação simulada para fins de demonstração. Não representa uma decisão de crédito.</p>
          </section>

          <section className="analyst-panel decision-panel">
            <div className="analyst-panel-heading"><div><h2>Decisão</h2><p>Escolha a próxima ação</p></div></div>
            {canAnalyze ? (
              <div className="analyst-decision-actions">
                <a className="analyst-primary-link" href={`/analyst/requests/${request.id}/proposal`}><Icon name="check" size={18} />Criar proposta</a>
                <button className="analyst-secondary-button" type="button" onClick={() => setShowDocumentRequest((visible) => !visible)}><Icon name="file" size={18} />Solicitar documentos</button>
                <button className="analyst-danger-button" type="button" onClick={() => setConfirmReject(true)}><Icon name="close" size={18} />Reprovar solicitação</button>
              </div>
            ) : <p className="analyst-readonly-note">Esta solicitação já foi encerrada ou não está disponível para decisão.</p>}

            {showDocumentRequest && (
              <form className="document-request-form" onSubmit={submitDocumentRequest}>
                <label htmlFor="document-request">Documento complementar</label>
                <textarea id="document-request" rows="3" required value={documentMessage} onChange={(event) => setDocumentMessage(event.target.value)} placeholder="Descreva o documento necessário" />
                <button className="analyst-primary-link" type="submit">Enviar solicitação</button>
              </form>
            )}
            {confirmReject && (
              <div className="analyst-confirm-box" role="group" aria-label="Confirmar reprovação">
                <p>Confirma a reprovação deste pedido? A decisão ficará registrada no histórico demonstrativo.</p>
                <div><button className="analyst-danger-button" type="button" onClick={rejectRequest}>Confirmar reprovação</button><button className="analyst-quiet-button" type="button" onClick={() => setConfirmReject(false)}>Voltar</button></div>
              </div>
            )}
            {notice && <p className="analyst-notice" role="status">{notice}</p>}
          </section>

          <section className="analyst-panel assigned-panel">
            <span className="assigned-icon"><Icon name="briefcase" size={18} /></span>
            <div><small>Analista responsável</small><strong>{request.analyst}</strong></div>
          </section>
        </aside>
      </div>
    </AnalystLayout>
  )
}

export function AnalystProposalPage({ analystName, onLogout, requestId }) {
  const request = analystRequests.find((item) => item.id === requestId)
  const [approvedAmount, setApprovedAmount] = useState(request?.amount || 0)
  const [interestRate, setInterestRate] = useState(1.49)
  const [installments, setInstallments] = useState(request?.term || 36)
  const [registered, setRegistered] = useState(false)
  const [notice, setNotice] = useState('')
  const monthlyRate = interestRate / 100
  const installmentValue = approvedAmount > 0 && monthlyRate > 0
    ? approvedAmount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -installments))
    : 0

  if (!request) {
    return <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="proposal"><div className="analyst-panel analyst-empty-state">Solicitação não encontrada.</div></AnalystLayout>
  }

  function saveProposal(event) {
    event.preventDefault()
    setRegistered(true)
    setNotice('Proposta registrada apenas nesta demonstração; nenhuma informação foi enviada ao servidor.')
  }

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="proposal">
      <a className="analyst-back-link" href={`/analyst/requests/${request.id}`}><Icon name="arrow-right" className="back-arrow" size={17} />Voltar para análise</a>
      <PageTitle
        eyebrow={`SOLICITAÇÃO #${request.id}`}
        title="Cadastro de proposta"
        description={`Defina as condições para ${request.client}.`}
      />
      <div className="proposal-page-grid">
        <form className="analyst-panel proposal-form" onSubmit={saveProposal}>
          <div className="analyst-panel-heading"><div><h2>Condições da proposta</h2><p>Os valores estimados são recalculados conforme você edita.</p></div></div>
          <label><span>Valor aprovado</span><div className="analyst-input-prefix"><b>R$</b><input type="number" min="1000" max={request.amount} step="500" required value={approvedAmount} onChange={(event) => setApprovedAmount(Number(event.target.value))} /></div><small>Solicitado pelo cliente: {currency.format(request.amount)}</small></label>
          <div className="proposal-fields-inline">
            <label><span>Taxa de juros mensal</span><div className="analyst-input-suffix"><input type="number" min="0.1" max="10" step="0.01" required value={interestRate} onChange={(event) => setInterestRate(Number(event.target.value))} /><b>% a.m.</b></div></label>
            <label><span>Quantidade de parcelas</span><select value={installments} onChange={(event) => setInstallments(Number(event.target.value))}>{[12, 24, 36, 48, 60].map((term) => <option value={term} key={term}>{term} parcelas</option>)}</select></label>
          </div>
          <div className="proposal-installment-preview"><span>Valor estimado da parcela</span><strong>{currency.format(installmentValue)}</strong><small>Estimativa sujeita à validação final.</small></div>
          {notice && <p className="analyst-notice" role="status">{notice}</p>}
          <button className="analyst-primary-link" type="submit" disabled={registered}>{registered ? 'Proposta registrada' : 'Registrar proposta'}<Icon name="check" size={18} /></button>
        </form>
        <aside className="analyst-panel proposal-client-summary">
          <span className="panel-icon"><Icon name="user" size={21} /></span>
          <h2>Resumo do cliente</h2>
          <p>Confira os dados principais antes de registrar as condições.</p>
          <div><small>Cliente</small><strong>{request.client}</strong></div>
          <div><small>Modalidade</small><strong>{request.modality}</strong></div>
          <div><small>Renda mensal informada</small><strong>{currency.format(request.monthlyIncome)}</strong></div>
          <RiskPill risk={request.risk} />
          <a className="analyst-text-link" href={`/analyst/requests/${request.id}`}>Ver análise completa <Icon name="arrow-right" size={16} /></a>
        </aside>
      </div>
    </AnalystLayout>
  )
}

export function AuditPage({ analystName, onLogout }) {
  const [query, setQuery] = useState('')
  const visibleEvents = auditEvents.filter((event) => (
    `${event.request} ${event.client} ${event.actor} ${event.previous} ${event.next}`
      .toLowerCase()
      .includes(query.toLowerCase())
  ))

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="audit">
      <PageTitle
        eyebrow="RASTREABILIDADE DE DECISÕES"
        title="Histórico e auditoria"
        description="Acompanhe alterações de status, responsáveis e observações."
      />
      <section className="analyst-panel audit-panel">
        <label className="analyst-search">
          <Icon name="search" size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por cliente, solicitação ou responsável" />
        </label>
        <div className="audit-table">
          <div className="audit-table-head"><span>Solicitação</span><span>Status anterior</span><span>Novo status</span><span>Responsável</span><span>Data e horário</span><span>Observação</span></div>
          {visibleEvents.map((event) => (
            <article className="audit-row" key={event.id}>
              <strong data-label="Solicitação"><a href={`/analyst/requests/${event.request}`}>#{event.request}</a><small>{event.client}</small></strong>
              <span data-label="Status anterior">{event.previous}</span>
              <span data-label="Novo status"><StatusPill status={event.next} /></span>
              <span data-label="Responsável">{event.actor}</span>
              <time data-label="Data e horário">{event.date}</time>
              <p data-label="Observação">{event.note}</p>
            </article>
          ))}
          {visibleEvents.length === 0 && <p className="analyst-empty-state">Nenhum registro corresponde à busca.</p>}
        </div>
      </section>
    </AnalystLayout>
  )
}

export function AnalystProfilePage({ analystName, analystEmail, onLogout }) {
  const initials = analystName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()

  return (
    <AnalystLayout analystName={analystName} onLogout={onLogout} activePage="profile">
      <PageTitle
        eyebrow="SUA CONTA"
        title="Meu perfil"
        description="Informações da sua conta na área de operações."
      />
      <section className="analyst-panel analyst-profile-card">
        <span className="analyst-profile-large-avatar">{initials}</span>
        <div className="analyst-profile-details">
          <div><span>Nome</span><strong>{analystName}</strong></div>
          <div><span>E-mail</span><strong>{analystEmail}</strong></div>
          <div><span>Perfil de acesso</span><strong>Analista</strong></div>
        </div>
        <p>As informações são demonstrativas e não podem ser alteradas enquanto o sistema não estiver conectado ao backend.</p>
      </section>
    </AnalystLayout>
  )
}
