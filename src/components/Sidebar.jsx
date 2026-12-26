import Icon from './Icon.jsx'
import Brand from './Brand.jsx'

const navigation = [
  { label: 'Dashboard', icon: 'home', href: '/dashboard', route: 'dashboard' },
  { label: 'Simular crédito', icon: 'sliders', href: '/simulator', route: 'simulator' },
  { label: 'Meus produtos', icon: 'grid', href: '/products', route: 'products' },
  { label: 'Minhas solicitações', icon: 'file', href: '/requests', route: 'requests' },
  { label: 'Meu perfil', icon: 'user', href: '/profile', route: 'profile' },
]

function Sidebar({ activeRoute, onLogout }) {
  return (
    <aside className="sidebar">
      <Brand href="/dashboard" />
      <p className="nav-caption">MENU PRINCIPAL</p>
      <nav className="side-nav" aria-label="Navegação principal">
        {navigation.map((item) => (
          <a
            className={`nav-link${item.route === activeRoute || (activeRoute === 'application' && item.route === 'simulator') ? ' is-active' : ''}`}
            href={item.href}
            key={item.label}
            aria-label={item.label}
            aria-current={item.route === activeRoute || (activeRoute === 'application' && item.route === 'simulator') ? 'page' : undefined}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
            {item.label === 'Minhas solicitações' && <span className="nav-count">5</span>}
          </a>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span className="tip-icon"><Icon name="help" size={17} /></span>
          <p>Precisa de uma mão?</p>
          <a href="#ajuda">Acesse nossa central de ajuda <Icon name="arrow-right" size={13} /></a>
        </div>
        <button className="nav-link logout-link" onClick={onLogout} type="button">
          <Icon name="logout" size={18} />
          <span>Sair</span>
        </button>
        <div className="sidebar-footer">© 2026 Libera.ai</div>
      </div>
    </aside>
  )
}

export default Sidebar
