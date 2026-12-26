import { useEffect, useRef, useState } from 'react'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import '../analyst.css'

const navigation = [
  { label: 'Dashboard', icon: 'home', href: '/analyst', route: 'dashboard' },
  { label: 'Solicitações', icon: 'file', href: '/analyst/requests', route: 'requests' },
  { label: 'Histórico e auditoria', icon: 'shield', href: '/analyst/audit', route: 'audit' },
]

const pageNames = {
  dashboard: 'Dashboard administrativo',
  requests: 'Gestão de solicitações',
  detail: 'Análise de solicitação',
  proposal: 'Cadastro de proposta',
  audit: 'Histórico e auditoria',
  profile: 'Meu perfil',
}

function AnalystLayout({ analystName, onLogout, activePage, children }) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef(null)
  const profileButtonRef = useRef(null)
  const initials = analystName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()

  useEffect(() => {
    if (!isProfileMenuOpen) return undefined

    function handlePointerDown(event) {
      if (!profileMenuRef.current?.contains(event.target)) {
        setIsProfileMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false)
        profileButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isProfileMenuOpen])

  return (
    <div className="analyst-shell">
      <aside className="analyst-sidebar">
        <Brand className="analyst-brand" href="/analyst" />
        <p className="analyst-nav-caption">OPERAÇÃO DE CRÉDITO</p>
        <nav className="analyst-nav" aria-label="Navegação do analista">
          {navigation.map((item) => {
            const isActive = item.route === activePage
              || (activePage === 'detail' && item.route === 'requests')
              || (activePage === 'proposal' && item.route === 'requests')

            return (
              <a
                className={`analyst-nav-link${isActive ? ' is-active' : ''}`}
                href={item.href}
                key={item.route}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>
        <div className="analyst-sidebar-bottom">
          <div className="analyst-role-card">
            <span><Icon name="briefcase" size={18} /></span>
            <div><strong>Área do analista</strong><small>Ambiente interno</small></div>
          </div>
          <button className="analyst-logout" type="button" onClick={onLogout}>
            <Icon name="logout" size={19} />Sair
          </button>
          <small className="analyst-copyright">Libera.ai · Operações</small>
        </div>
      </aside>

      <main className="analyst-main">
        <header className="analyst-topbar">
          <div className="analyst-breadcrumb"><span>Operações</span><Icon name="chevron-right" size={15} /><strong>{pageNames[activePage]}</strong></div>
          <div className="analyst-user">
            <span className="analyst-role-badge">ANALISTA</span>
            <div className="profile-menu-container" ref={profileMenuRef}>
              <button
                className="profile-button analyst-profile-button"
                ref={profileButtonRef}
                type="button"
                aria-label={`Menu do perfil de ${analystName}`}
                aria-haspopup="menu"
                aria-expanded={isProfileMenuOpen}
                onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
              >
                <span className="analyst-avatar">{initials}</span>
                <span className="analyst-user-name">{analystName}</span>
                <Icon name="chevron-down" size={16} />
              </button>
              {isProfileMenuOpen && (
                <div className="profile-dropdown" role="menu" aria-label="Menu do perfil">
                  <div className="profile-dropdown-heading">
                    <span className="analyst-avatar">{initials}</span>
                    <div><strong>{analystName}</strong><span>Área de analista</span></div>
                  </div>
                  <a
                    className="profile-menu-item"
                    href="/analyst/profile"
                    role="menuitem"
                    onClick={() => setIsProfileMenuOpen(false)}
                  >
                    <Icon name="user" size={18} />
                    Meu perfil
                  </a>
                  <button
                    className="profile-menu-item profile-menu-logout"
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsProfileMenuOpen(false)
                      onLogout()
                    }}
                  >
                    <Icon name="logout" size={18} />
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="analyst-content">{children}</div>
      </main>
    </div>
  )
}

export default AnalystLayout
