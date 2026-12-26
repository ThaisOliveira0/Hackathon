import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import Sidebar from './Sidebar.jsx'
import '../App.css'
import '../client-pages.css'

const pageTitles = {
  dashboard: 'Dashboard',
  products: 'Produtos de crédito',
  simulator: 'Simulador de crédito',
  application: 'Solicitação de crédito',
  requests: 'Minhas solicitações',
  profile: 'Meu perfil',
}

function ClientLayout({ userName, onLogout, activeRoute, children }) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef(null)
  const profileButtonRef = useRef(null)
  const initials = userName
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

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
    <div className="app-shell">
      <Sidebar activeRoute={activeRoute} onLogout={onLogout} />
      <main className="dashboard" id="dashboard">
        <header className="topbar" id="perfil">
          <div className="breadcrumb">
            <span>Área do cliente</span>
            <Icon name="chevron-right" size={16} />
            <strong>{pageTitles[activeRoute]}</strong>
          </div>
          <div className="topbar-actions">
            <button className="icon-button notification-button" aria-label="Notificações">
              <Icon name="bell" size={20} />
              <span className="notification-dot" />
            </button>
            <div className="profile-menu-container" ref={profileMenuRef}>
              <button
                className="profile-button"
                ref={profileButtonRef}
                type="button"
                aria-label={`Menu do perfil de ${userName}`}
                aria-haspopup="menu"
                aria-expanded={isProfileMenuOpen}
                onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
              >
                <span className="avatar">{initials}</span>
                <span className="profile-name">{userName}</span>
                <Icon name="chevron-down" size={16} />
              </button>
              {isProfileMenuOpen && (
                <div className="profile-dropdown" role="menu" aria-label="Menu do perfil">
                  <div className="profile-dropdown-heading">
                    <span className="avatar">{initials}</span>
                    <div><strong>{userName}</strong><span>Minha conta</span></div>
                  </div>
                  <a
                    className="profile-menu-item"
                    href="/profile"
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
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  )
}

export default ClientLayout
