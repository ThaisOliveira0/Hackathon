import { useState } from 'react'
import ClientLayout from './ClientLayout.jsx'
import Icon from './Icon.jsx'

const products = [
  {
    id: 'personal',
    title: 'Empréstimo pessoal',
    description: 'Crédito rápido, simples e sem burocracia para tirar seus planos do papel.',
    icon: 'user',
    highlights: ['De R$ 1.000 a R$ 50.000', 'Prazo de 6 a 60 meses', 'Taxas a partir de 1,49% a.m.'],
  },
  {
    id: 'consignado',
    title: 'Crédito consignado',
    description: 'Condições especiais e parcelas descontadas diretamente em folha.',
    icon: 'id-card',
    highlights: ['De R$ 1.000 a R$ 90.000', 'Prazo de 6 a 96 meses', 'Taxas a partir de 1,20% a.m.'],
  },
  {
    id: 'vehicle',
    title: 'Financiamento de veículos',
    description: 'Conquiste seu carro novo ou usado com condições feitas para você.',
    icon: 'car',
    highlights: ['Financiamento de até 100% do valor', 'Prazo de 12 a 60 meses', 'Taxas competitivas'],
  },
]

const requestHistory = [
  { id: '00124', product: 'Financiamento de veículos', icon: 'car', amount: 45000, status: 'Em análise', date: '16/12/2026' },
  { id: '00123', product: 'Crédito consignado', icon: 'id-card', amount: 12000, status: 'Aprovada', date: '10/12/2026' },
  { id: '00122', product: 'Empréstimo pessoal', icon: 'user', amount: 8000, status: 'Em documentos', date: '05/12/2026' },
  { id: '00121', product: 'Financiamento de veículos', icon: 'car', amount: 60000, status: 'Reprovada', date: '28/11/2026' },
  { id: '00120', product: 'Crédito consignado', icon: 'id-card', amount: 15000, status: 'Em análise', date: '25/11/2026' },
]

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const statusClass = {
  'Em análise': 'analysis',
  Aprovada: 'approved',
  'Em documentos': 'documents',
  Reprovada: 'rejected',
}

function PageIntro({ eyebrow, title, description, icon }) {
  return (
    <section className="page-intro">
      {icon && <span className="page-intro-icon"><Icon name={icon} size={29} /></span>}
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

function HelpBanner() {
  return (
    <aside className="help-banner">
      <span className="help-banner-icon"><Icon name="info" size={23} /></span>
      <div>
        <strong>Ainda tem dúvidas?</strong>
        <p>Estamos por aqui para ajudar você em cada etapa.</p>
      </div>
      <a className="secondary-button" href="mailto:atendimento@libera.ai">
        <Icon name="help" size={18} />
        Falar com a equipe
      </a>
    </aside>
  )
}

export function ProductsPage({ userName, onLogout }) {
  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="products">
      <PageIntro
        eyebrow="ESCOLHA O QUE FAZ SENTIDO PARA VOCÊ"
        title={`Olá, ${userName.split(' ')[0]}!`}
        description="Conheça nossas opções de crédito e encontre a que combina com seus planos."
      />
      <section className="page-banner products-banner">
        <span className="page-banner-icon"><Icon name="activity" size={32} /></span>
        <div>
          <p>CRÉDITO MAIS SIMPLES</p>
          <h2>Realize seus planos com a gente</h2>
          <span>Simule e descubra condições personalizadas para você.</span>
        </div>
        <a className="primary-link" href="/simulator">
          Simular crédito <Icon name="arrow-right" size={18} />
        </a>
      </section>
      <section className="product-section">
        <div className="section-heading">
          <div>
            <h2>Nossos produtos de crédito</h2>
            <p>Opções transparentes para diferentes momentos da vida</p>
          </div>
        </div>
        <div className="product-list">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <span className="product-icon"><Icon name={product.icon} size={28} /></span>
              <div className="product-copy">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
              <ul className="product-highlights">
                {product.highlights.map((highlight) => (
                  <li key={highlight}><Icon name="check" size={17} />{highlight}</li>
                ))}
              </ul>
              <a className="outline-button" href={`/simulator?product=${product.id}`}>
                Simular crédito <Icon name="arrow-right" size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <HelpBanner />
    </ClientLayout>
  )
}

export function SimulatorPage({ userName, onLogout }) {
  const search = new URLSearchParams(window.location.search)
  const initialProduct = products.some((product) => product.id === search.get('product'))
    ? search.get('product')
    : 'personal'
  const [productId, setProductId] = useState(initialProduct)
  const [amount, setAmount] = useState(5000)
  const [term, setTerm] = useState(24)
  const [income, setIncome] = useState(3500)
  const selectedProduct = products.find((product) => product.id === productId)
  const rate = productId === 'consignado' ? 0.012 : productId === 'vehicle' ? 0.0135 : 0.0149
  const installment = amount > 0
    ? amount * rate / (1 - Math.pow(1 + rate, -term))
    : 0
  const incomeShare = income > 0 ? Math.round((installment / income) * 100) : 0

  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="simulator">
      <PageIntro
        eyebrow="ENCONTRE UMA OPÇÃO PARA VOCÊ"
        title="Simulador de crédito"
        description="Preencha os dados e veja uma estimativa personalizada, sem compromisso."
        icon="calculator"
      />
      <div className="simulator-layout">
        <form className="simulator-form" onSubmit={(event) => event.preventDefault()}>
          <fieldset className="product-choices">
            <legend>Modalidade</legend>
            {products.map((product) => (
              <label className={`product-choice${productId === product.id ? ' is-selected' : ''}`} key={product.id}>
                <input
                  type="radio"
                  name="product"
                  value={product.id}
                  checked={productId === product.id}
                  onChange={() => setProductId(product.id)}
                />
                <Icon name={product.icon} size={25} />
                <span>{product.title}</span>
              </label>
            ))}
          </fieldset>

          <label className="form-field form-field-wide">
            <span>Valor desejado</span>
            <span className="input-with-prefix">
              <span>R$</span>
              <input
                type="number"
                min="1000"
                max={productId === 'consignado' ? '90000' : '50000'}
                step="500"
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
                required
              />
            </span>
            <small>Valores entre R$ 1.000 e R$ {productId === 'consignado' ? '90.000' : '50.000'}.</small>
          </label>

          <label className="form-field">
            <span>Prazo</span>
            <span className="input-with-icon">
              <Icon name="calendar" size={19} />
              <select value={term} onChange={(event) => setTerm(Number(event.target.value))}>
                {[12, 24, 36, 48, 60].map((months) => (
                  <option value={months} key={months}>{months} meses</option>
                ))}
              </select>
            </span>
          </label>

          <label className="form-field">
            <span>Renda mensal</span>
            <span className="input-with-prefix">
              <span>R$</span>
              <input
                type="number"
                min="0"
                step="100"
                value={income}
                onChange={(event) => setIncome(Number(event.target.value))}
                required
              />
            </span>
          </label>
          <p className="field-note"><Icon name="lock" size={16} /> Seus dados são usados somente para esta simulação.</p>
        </form>

        <aside className="simulation-result">
          <p className="result-eyebrow">ESTIMATIVA PERSONALIZADA</p>
          <h2>Sua simulação</h2>
          <div className="result-installment">
            <span className="result-check"><Icon name="check" size={30} /></span>
            <div>
              <span>Valor estimado da parcela</span>
              <strong>{currency.format(installment)}</strong>
              <span>em {term} meses</span>
            </div>
          </div>
          <div className="result-total">
            <Icon name="activity" size={24} />
            <div>
              <span>Custo total estimado</span>
              <strong>{currency.format(installment * term)}</strong>
            </div>
          </div>
          <p className="income-share">
            Parcela estimada em <strong>{incomeShare}%</strong> da renda mensal informada.
          </p>
          <p className="result-disclaimer">
            <Icon name="info" size={18} />
            Valores estimados para {selectedProduct.title.toLowerCase()} e sujeitos à análise de crédito.
          </p>
          <a className="primary-link result-action" href={`/application?product=${productId}&amount=${amount}&term=${term}`}>
            Continuar solicitação <Icon name="arrow-right" size={18} />
          </a>
        </aside>
      </div>
      <aside className="tip-banner">
        <span><Icon name="help" size={23} /></span>
        <div>
          <strong>Dica da Libera.ai</strong>
          <p>Compare o valor da parcela com seu orçamento antes de continuar.</p>
        </div>
      </aside>
    </ClientLayout>
  )
}

const applicationSteps = ['Dados pessoais', 'Dados financeiros', 'Finalidade', 'Documentos', 'Confirmação']

function ApplicationField({ label, name, type = 'text', required = true, value, onChange, children, className = '', ...inputProps }) {
  return (
    <label className={`form-field ${className}`}>
      <span>{label}</span>
      {children || (
        <input
          name={name}
          type={type}
          value={value || ''}
          onChange={onChange}
          required={required}
          {...inputProps}
        />
      )}
    </label>
  )
}

export function ApplicationPage({ userName, onLogout }) {
  const search = new URLSearchParams(window.location.search)
  const productQuery = search.get('product')
  const requestedAmount = Number(search.get('amount'))
  const requestedTerm = Number(search.get('term'))
  const amount = requestedAmount >= 1000 ? requestedAmount : 50000
  const term = requestedTerm >= 6 ? requestedTerm : 48
  const product = products.find((item) => item.id === productQuery) || products[2]
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState({ fullName: userName })
  const [complete, setComplete] = useState(false)

  function updateField(event) {
    setDetails((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function renderStep() {
    if (step === 0) {
      return (
        <>
          <h2>Dados pessoais</h2>
          <p className="form-section-copy">Informe seus dados para dar continuidade à sua solicitação.</p>
          <div className="application-fields">
            <ApplicationField label="Nome completo" name="fullName" value={details.fullName} onChange={updateField} autoComplete="name" />
            <ApplicationField label="CPF" name="cpf" value={details.cpf} onChange={updateField} inputMode="numeric" placeholder="000.000.000-00" />
            <ApplicationField label="Data de nascimento" name="birthDate" type="date" value={details.birthDate} onChange={updateField} />
            <ApplicationField label="Telefone celular" name="phone" type="tel" value={details.phone} onChange={updateField} autoComplete="tel" placeholder="(11) 98765-4321" />
            <ApplicationField label="E-mail" name="email" type="email" value={details.email} onChange={updateField} autoComplete="email" />
            <ApplicationField label="CEP" name="zip" value={details.zip} onChange={updateField} inputMode="numeric" placeholder="00000-000" />
            <ApplicationField label="Endereço" name="address" value={details.address} onChange={updateField} className="application-field-wide" autoComplete="street-address" />
            <ApplicationField label="Estado" name="state" value={details.state} onChange={updateField}>
              <select name="state" value={details.state || ''} onChange={updateField} required>
                <option value="" disabled>Selecione</option>
                <option>AC</option><option>AL</option><option>AP</option><option>AM</option><option>BA</option><option>CE</option>
                <option>DF</option><option>ES</option><option>GO</option><option>MA</option><option>MT</option><option>MS</option>
                <option>MG</option><option>PA</option><option>PB</option><option>PR</option><option>PE</option><option>PI</option>
                <option>RJ</option><option>RN</option><option>RS</option><option>RO</option><option>RR</option><option>SC</option>
                <option>SP</option><option>SE</option><option>TO</option>
              </select>
            </ApplicationField>
          </div>
        </>
      )
    }

    if (step === 1) {
      return (
        <>
          <h2>Dados financeiros</h2>
          <p className="form-section-copy">Essas informações ajudam a encontrar condições adequadas ao seu perfil.</p>
          <div className="application-fields">
            <ApplicationField label="Renda mensal" name="monthlyIncome" type="number" value={details.monthlyIncome} onChange={updateField} min="0" placeholder="R$ 0,00" />
            <ApplicationField label="Ocupação" name="occupation" value={details.occupation} onChange={updateField} placeholder="Ex.: Analista de sistemas" />
            <ApplicationField label="Tipo de vínculo" name="employment" value={details.employment} onChange={updateField}>
              <select name="employment" value={details.employment || ''} onChange={updateField} required>
                <option value="" disabled>Selecione</option>
                <option>CLT</option><option>Autônomo(a)</option><option>Servidor(a) público(a)</option><option>Aposentado(a)</option>
              </select>
            </ApplicationField>
            <ApplicationField label="Tempo de trabalho (anos)" name="workYears" type="number" value={details.workYears} onChange={updateField} min="0" />
          </div>
        </>
      )
    }

    if (step === 2) {
      return (
        <>
          <h2>Finalidade do crédito</h2>
          <p className="form-section-copy">Conte um pouco sobre como pretende usar o crédito.</p>
          <div className="application-fields">
            <ApplicationField label="Objetivo principal" name="purpose" value={details.purpose} onChange={updateField}>
              <select name="purpose" value={details.purpose || ''} onChange={updateField} required>
                <option value="" disabled>Selecione uma opção</option>
                <option>Compra de veículo</option><option>Reforma</option><option>Organização financeira</option><option>Outro objetivo</option>
              </select>
            </ApplicationField>
            <ApplicationField label="Descreva seu plano" name="purposeDetails" value={details.purposeDetails} onChange={updateField} placeholder="Informações adicionais (opcional)" required={false} />
          </div>
        </>
      )
    }

    if (step === 3) {
      return (
        <>
          <h2>Envio de documentos</h2>
          <p className="form-section-copy">Você pode anexar os documentos agora ou enviar depois pelo painel.</p>
          <div className="upload-box">
            <Icon name="file" size={32} />
            <strong>Documento de identificação</strong>
            <span>PDF, JPG ou PNG — até 10 MB</span>
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" />
          </div>
        </>
      )
    }

    return (
      <>
        <h2>Revise sua solicitação</h2>
        <p className="form-section-copy">Confira os dados antes de concluir o envio.</p>
        <dl className="review-list">
          <div><dt>Nome</dt><dd>{details.fullName || userName}</dd></div>
          <div><dt>E-mail</dt><dd>{details.email || 'Não informado'}</dd></div>
          <div><dt>Modalidade</dt><dd>{product.title}</dd></div>
          <div><dt>Finalidade</dt><dd>{details.purpose || 'Não informada'}</dd></div>
        </dl>
        <p className="review-note"><Icon name="info" size={18} /> Esta demonstração não envia seus dados para um serviço.</p>
      </>
    )
  }

  function submitStep(event) {
    event.preventDefault()
    if (step === applicationSteps.length - 1) {
      setComplete(true)
      return
    }
    setStep((current) => current + 1)
  }

  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="application">
      <PageIntro
        eyebrow="FINANCIAMENTO DE VEÍCULOS"
        title={`Olá, ${userName.split(' ')[0]}!`}
        description="Preencha as etapas para solicitar seu crédito."
      />
      {complete ? (
        <section className="application-complete">
          <span><Icon name="check" size={34} /></span>
          <h2>Solicitação pronta para continuar</h2>
          <p>Este protótipo não enviou nem armazenou os dados preenchidos.</p>
          <a className="primary-link" href="/dashboard">Voltar ao dashboard <Icon name="arrow-right" size={18} /></a>
        </section>
      ) : (
        <>
          <nav className="application-stepper" aria-label="Etapas da solicitação">
            {applicationSteps.map((label, index) => (
              <div className={`stepper-item${index === step ? ' is-current' : ''}${index < step ? ' is-done' : ''}`} key={label}>
                <span>{index < step ? <Icon name="check" size={16} /> : index + 1}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </nav>
          <div className="application-layout">
            <form className="application-form" onSubmit={submitStep}>
              {renderStep()}
              <div className="application-controls">
                <button
                  className="outline-button"
                  type="button"
                  onClick={() => setStep((current) => Math.max(current - 1, 0))}
                  disabled={step === 0}
                >
                  <Icon name="arrow-right" className="back-arrow" size={17} /> Voltar
                </button>
                <button className="primary-link" type="submit">
                  {step === applicationSteps.length - 1 ? 'Concluir' : 'Próximo passo'}
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            </form>
            <aside className="application-summary">
              <h2><Icon name="file" size={22} /> Resumo da solicitação</h2>
              <div className="summary-detail">
                <span>Modalidade</span>
                <strong><Icon name={product.icon} size={19} />{product.title}</strong>
              </div>
              <div className="summary-detail">
                <span>Valor desejado</span>
                <strong className="summary-amount">{currency.format(amount)}</strong>
              </div>
              <div className="summary-detail">
                <span>Prazo</span>
                <strong><Icon name="calendar" size={18} />{term} meses</strong>
              </div>
              <p className="summary-disclaimer"><Icon name="info" size={17} /> Valores podem mudar após análise do perfil.</p>
            </aside>
          </div>
        </>
      )}
      <aside className="tip-banner security-banner">
        <span><Icon name="shield" size={24} /></span>
        <div><strong>Seus dados estão seguros</strong><p>Utilizamos tecnologia de ponta para proteger suas informações.</p></div>
      </aside>
    </ClientLayout>
  )
}

const requestFilters = ['Todas', 'Em análise', 'Aprovada', 'Em documentos', 'Reprovada']

export function RequestsPage({ userName, onLogout }) {
  const [filter, setFilter] = useState('Todas')
  const visibleRequests = filter === 'Todas'
    ? requestHistory
    : requestHistory.filter((request) => request.status === filter)

  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="requests">
      <PageIntro
        eyebrow="ACOMPANHE CADA ETAPA"
        title={`Olá, ${userName.split(' ')[0]}!`}
        description="Confira o histórico e o andamento das suas solicitações."
        icon="file"
      />
      <section className="requests-page-section">
        <div className="filter-tabs" role="group" aria-label="Filtrar solicitações">
          {requestFilters.map((item) => (
            <button
              className={filter === item ? 'is-selected' : ''}
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item} <span>{item === 'Todas' ? requestHistory.length : requestHistory.filter((request) => request.status === item).length}</span>
            </button>
          ))}
        </div>
        <div className="request-table">
          <div className="request-table-head">
            <span>Número</span><span>Modalidade</span><span>Valor solicitado</span><span>Status</span><span>Data</span><span />
          </div>
          {visibleRequests.map((request) => (
            <article className="history-row" key={request.id}>
              <strong className="history-id" data-label="Solicitação">#{request.id}</strong>
              <span className="history-product" data-label="Modalidade"><Icon name={request.icon} size={21} />{request.product}</span>
              <strong className="history-amount" data-label="Valor">{currency.format(request.amount)}</strong>
              <span className={`history-status status-${statusClass[request.status]}`} data-label="Status">{request.status}</span>
              <time data-label="Data">{request.date}</time>
              <a
                className="outline-button history-details"
                href={`/requests/${request.id}`}
              >
                Ver detalhes <Icon name="arrow-right" size={16} />
              </a>
            </article>
          ))}
        </div>
        {visibleRequests.length === 0 && <p className="empty-state">Nenhuma solicitação encontrada nesta categoria.</p>}
      </section>
      <HelpBanner />
    </ClientLayout>
  )
}

const requestStages = ['Solicitação recebida', 'Documentos', 'Análise de crédito', 'Resultado']

function RequestTimeline({ status, date }) {
  const activeStage = status === 'Em documentos'
    ? 1
    : status === 'Em análise'
      ? 2
      : 3

  return (
    <ol className="detail-timeline">
      {requestStages.map((stage, index) => (
        <li
          className={`${index < activeStage ? 'is-complete' : ''}${index === activeStage ? ' is-current' : ''}`}
          key={stage}
        >
          <span className="timeline-marker">
            {index < activeStage ? <Icon name="check" size={15} /> : index + 1}
          </span>
          <div>
            <strong>{stage}</strong>
            <span>{index < activeStage ? `Concluído · ${date}` : index === activeStage ? status : 'Aguardando etapa anterior'}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function RequestDetailsPage({ requestId, userName, onLogout }) {
  const request = requestHistory.find((item) => item.id === requestId)
  const [status, setStatus] = useState(request?.status || '')
  const [pendingAction, setPendingAction] = useState('')
  const [notice, setNotice] = useState('')
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState([
    {
      author: 'Equipe Libera.ai',
      date: '16/12/2026 às 09:30',
      text: request?.status === 'Em documentos'
        ? 'Para seguir com a análise, envie um comprovante de renda atualizado.'
        : 'Recebemos sua solicitação. Você pode acompanhar as próximas etapas por aqui.',
    },
  ])

  if (!request) {
    return (
      <ClientLayout userName={userName} onLogout={onLogout} activeRoute="requests">
        <section className="request-not-found">
          <h1>Solicitação não encontrada</h1>
          <p>Confira o número informado ou volte para a lista de solicitações.</p>
          <a className="primary-link" href="/requests">Voltar às solicitações</a>
        </section>
      </ClientLayout>
    )
  }

  const isApproved = request.status === 'Aprovada'
  const canCancel = status === 'Em análise' || status === 'Em documentos'
  const installment = request.amount * 0.012 / (1 - Math.pow(1.012, -36))

  function addComment(event) {
    event.preventDefault()
    const text = comment.trim()
    if (!text) return

    setComments((current) => [
      ...current,
      { author: userName, date: 'Agora', text },
    ])
    setComment('')
    setNotice('Comentário adicionado neste protótipo.')
  }

  function confirmAction() {
    const nextStatus = {
      accept: 'Proposta aceita',
      refuse: 'Proposta recusada',
      cancel: 'Cancelada',
    }[pendingAction]

    setStatus(nextStatus)
    setNotice(`${nextStatus}. Essa alteração existe apenas nesta demonstração.`)
    setPendingAction('')
  }

  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="requests">
      <div className="detail-page-heading">
        <a className="back-link" href="/requests"><Icon name="arrow-right" className="back-arrow" size={17} />Minhas solicitações</a>
        <div className="detail-heading-row">
          <div>
            <p className="eyebrow">DETALHES DA SOLICITAÇÃO</p>
            <h1>Solicitação #{request.id}</h1>
          </div>
          <span className={`history-status status-${statusClass[request.status] || 'analysis'}`}>{status}</span>
        </div>
      </div>

      <div className="request-detail-grid">
        <div className="request-detail-main">
          <section className="detail-panel">
            <div className="detail-panel-heading">
              <span className="detail-panel-icon"><Icon name={request.icon} size={23} /></span>
              <div>
                <h2>Informações do pedido</h2>
                <p>Resumo da sua solicitação de crédito</p>
              </div>
            </div>
            <dl className="detail-info-grid">
              <div><dt>Modalidade</dt><dd>{request.product}</dd></div>
              <div><dt>Número do pedido</dt><dd>#{request.id}</dd></div>
              <div><dt>Valor solicitado</dt><dd>{currency.format(request.amount)}</dd></div>
              <div><dt>Data da solicitação</dt><dd>{request.date}</dd></div>
            </dl>
          </section>

          <section className="detail-panel">
            <div className="detail-panel-heading">
              <span className="detail-panel-icon"><Icon name="activity" size={23} /></span>
              <div>
                <h2>Linha do tempo</h2>
                <p>Acompanhe o andamento do pedido</p>
              </div>
            </div>
            <RequestTimeline status={status} date={request.date} />
          </section>

          {request.status === 'Em documentos' && status === 'Em documentos' && (
            <section className="detail-panel pending-panel">
              <div className="detail-panel-heading">
                <span className="detail-panel-icon pending-icon"><Icon name="file" size={23} /></span>
                <div>
                  <h2>Pendências</h2>
                  <p>Precisamos destas informações para continuar</p>
                </div>
              </div>
              <ul className="pending-list">
                <li><Icon name="file" size={18} /><span>Comprovante de renda atualizado</span><strong>Pendente</strong></li>
                <li><Icon name="id-card" size={18} /><span>Documento de identificação legível</span><strong>Pendente</strong></li>
              </ul>
              <a className="outline-button" href="/application">
                Continuar solicitação <Icon name="arrow-right" size={17} />
              </a>
            </section>
          )}

          <section className="detail-panel comments-panel">
            <div className="detail-panel-heading">
              <span className="detail-panel-icon"><Icon name="message" size={23} /></span>
              <div>
                <h2>Comentários</h2>
                <p>Mensagens sobre este pedido</p>
              </div>
            </div>
            <div className="comment-list">
              {comments.map((item, index) => (
                <article className="comment-item" key={`${item.author}-${item.date}-${index}`}>
                  <span className="comment-avatar">{item.author === userName ? 'MA' : 'LA'}</span>
                  <div>
                    <div className="comment-meta"><strong>{item.author}</strong><time>{item.date}</time></div>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <form className="comment-form" onSubmit={addComment}>
              <label className="sr-only" htmlFor="request-comment">Escreva um comentário</label>
              <textarea
                id="request-comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Escreva uma mensagem..."
                rows="3"
                maxLength="500"
                required
              />
              <button className="primary-link" type="submit">
                Enviar comentário <Icon name="arrow-right" size={17} />
              </button>
            </form>
          </section>
        </div>

        <aside className="request-detail-aside">
          {isApproved && (
            <section className="detail-panel approved-proposal">
              <span className="proposal-badge"><Icon name="check" size={17} />Proposta aprovada</span>
              <h2>Sua proposta</h2>
              <p>Confira as condições aprovadas para esta solicitação.</p>
              <div className="proposal-amount">{currency.format(request.amount)}</div>
              <div className="proposal-detail"><span>Parcela estimada</span><strong>{currency.format(installment)}</strong></div>
              <div className="proposal-detail"><span>Prazo</span><strong>36 meses</strong></div>
              <div className="proposal-detail"><span>Taxa mensal</span><strong>1,20% a.m.</strong></div>
            </section>
          )}
          <section className="detail-panel action-panel">
            <h2>Ações disponíveis</h2>
            {isApproved && status === 'Aprovada' && (
              <div className="proposal-actions">
                <button className="primary-link" type="button" onClick={() => setPendingAction('accept')}>
                  Aceitar proposta <Icon name="check" size={18} />
                </button>
                <button className="outline-button" type="button" onClick={() => setPendingAction('refuse')}>
                  Recusar proposta
                </button>
              </div>
            )}
            {canCancel && (
              <button className="cancel-request-button" type="button" onClick={() => setPendingAction('cancel')}>
                Cancelar solicitação
              </button>
            )}
            {(!isApproved || status !== 'Aprovada') && !canCancel && (
              <p className="action-unavailable">Nenhuma ação disponível para o status atual.</p>
            )}
            {pendingAction && (
              <div className="action-confirmation" role="group" aria-label="Confirmar ação">
                <p>
                  {pendingAction === 'cancel'
                    ? 'Deseja cancelar esta solicitação?'
                    : `Confirma que deseja ${pendingAction === 'accept' ? 'aceitar' : 'recusar'} a proposta?`}
                </p>
                <div>
                  <button className="primary-link" type="button" onClick={confirmAction}>Confirmar</button>
                  <button className="outline-button" type="button" onClick={() => setPendingAction('')}>Voltar</button>
                </div>
              </div>
            )}
            {notice && <p className="detail-notice" role="status">{notice}</p>}
          </section>
          <aside className="detail-security-note">
            <Icon name="shield" size={20} />
            <p>Seus dados e mensagens são tratados com segurança.</p>
          </aside>
        </aside>
      </div>
    </ClientLayout>
  )
}

const initialProfile = {
  name: 'Mariana Silva Santos',
  cpf: '***.***.***-**',
  birthDate: '1992-05-14',
  email: 'mariana.santos@email.com',
  phone: '(11) 98765-4321',
}

export function ProfilePage({ userName, onLogout }) {
  const [profile, setProfile] = useState({ ...initialProfile, name: userName })
  const [profileNotice, setProfileNotice] = useState('')
  const [passwordNotice, setPasswordNotice] = useState('')

  function updateProfile(event) {
    event.preventDefault()
    setProfileNotice('Alterações demonstrativas. Os dados não foram enviados nem salvos em um servidor.')
  }

  function updatePassword(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const newPassword = String(values.get('newPassword'))
    const confirmPassword = String(values.get('confirmPassword'))
    if (newPassword !== confirmPassword) {
      setPasswordNotice('A nova senha e a confirmação precisam ser iguais.')
      return
    }

    event.currentTarget.reset()
    setPasswordNotice('Demonstração: nenhuma senha foi alterada ou armazenada.')
  }

  function changeProfileField(event) {
    const { name, value } = event.target
    setProfile((current) => ({ ...current, [name]: value }))
  }

  return (
    <ClientLayout userName={userName} onLogout={onLogout} activeRoute="profile">
      <div className="profile-page-heading">
        <p className="eyebrow">SUA CONTA LIBERA.AI</p>
        <h1>Meu perfil</h1>
        <p>Gerencie seus dados cadastrais e informações de acesso.</p>
      </div>

      <div className="profile-page-grid">
        <div className="profile-page-main">
          <section className="detail-panel profile-form-panel">
            <div className="detail-panel-heading">
              <span className="detail-panel-icon"><Icon name="user" size={23} /></span>
              <div><h2>Dados cadastrais</h2><p>Mantenha suas informações atualizadas</p></div>
            </div>
            <form className="profile-fields" onSubmit={updateProfile}>
              <label className="form-field">
                <span>Nome completo</span>
                <input name="name" value={profile.name} onChange={changeProfileField} autoComplete="name" required />
              </label>
              <label className="form-field">
                <span>CPF</span>
                <input name="cpf" value={profile.cpf} readOnly />
              </label>
              <label className="form-field">
                <span>Data de nascimento</span>
                <input type="date" name="birthDate" value={profile.birthDate} onChange={changeProfileField} />
              </label>
              <label className="form-field">
                <span>E-mail</span>
                <input type="email" name="email" value={profile.email} onChange={changeProfileField} autoComplete="email" required />
              </label>
              <label className="form-field">
                <span>Telefone celular</span>
                <input type="tel" name="phone" value={profile.phone} onChange={changeProfileField} autoComplete="tel" required />
              </label>
              {profileNotice && <p className="profile-notice" role="status">{profileNotice}</p>}
              <button className="primary-link" type="submit">Salvar alterações <Icon name="check" size={18} /></button>
            </form>
          </section>

          <section className="detail-panel profile-form-panel">
            <div className="detail-panel-heading">
              <span className="detail-panel-icon"><Icon name="lock" size={23} /></span>
              <div><h2>Alteração de senha</h2><p>Escolha uma senha forte e que você não use em outros sites</p></div>
            </div>
            <form className="profile-fields password-fields" onSubmit={updatePassword}>
              <label className="form-field">
                <span>Senha atual</span>
                <input type="password" name="currentPassword" autoComplete="current-password" minLength="8" required />
              </label>
              <label className="form-field">
                <span>Nova senha</span>
                <input type="password" name="newPassword" autoComplete="new-password" minLength="8" required />
              </label>
              <label className="form-field">
                <span>Confirmar nova senha</span>
                <input type="password" name="confirmPassword" autoComplete="new-password" minLength="8" required />
              </label>
              {passwordNotice && <p className="profile-notice" role="status">{passwordNotice}</p>}
              <button className="outline-button" type="submit">Atualizar senha <Icon name="arrow-right" size={17} /></button>
            </form>
          </section>
        </div>

        <aside className="detail-panel contact-panel">
          <span className="detail-panel-icon"><Icon name="message" size={23} /></span>
          <h2>Informações de contato</h2>
          <p>Usamos estes canais para falar sobre suas solicitações.</p>
          <div className="contact-value"><Icon name="mail" size={19} /><div><span>E-mail</span><strong>{profile.email}</strong></div></div>
          <div className="contact-value"><Icon name="phone" size={19} /><div><span>Telefone</span><strong>{profile.phone}</strong></div></div>
          <p className="contact-note"><Icon name="info" size={17} /> Confira se seus dados estão corretos para não perder atualizações importantes.</p>
        </aside>
      </div>
    </ClientLayout>
  )
}
