import { useEffect, useState } from 'react'
import AuthPage from './components/AuthPage.jsx'
import Dashboard from './components/Dashboard.jsx'
import {
  ApplicationPage,
  ProductsPage,
  ProfilePage,
  RequestDetailsPage,
  RequestsPage,
  SimulatorPage,
} from './components/ClientPages.jsx'
import {
  AnalystDashboard,
  AnalystProposalPage,
  AnalystProfilePage,
  AnalystRequestDetailsPage,
  AnalystRequestsPage,
  AuditPage,
} from './components/AnalystPages.jsx'

const clientRoutes = ['/dashboard', '/products', '/simulator', '/application', '/requests', '/profile']
const analystRoutes = ['/analyst', '/analyst/dashboard', '/analyst/requests', '/analyst/audit', '/analyst/profile']

function currentRoute() {
  const path = window.location.pathname
  return path === '/register'
    || clientRoutes.includes(path)
    || /^\/requests\/[^/]+$/.test(path)
    || analystRoutes.includes(path)
    || /^\/analyst\/requests\/[^/]+(?:\/proposal)?$/.test(path)
    ? path
    : '/login'
}

function App() {
  const [route, setRoute] = useState(currentRoute)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const path = currentRoute()
    if (window.location.pathname !== path) {
      window.history.replaceState({}, '', path)
    }

    const handlePopState = () => setRoute(currentRoute())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(path) {
    window.history.pushState({}, '', path)
    setRoute(path)
    window.scrollTo(0, 0)
  }

  const clientProps = {
    userName: user?.role === 'client' ? user.name : 'Mariana Alves',
    onLogout: () => {
      setUser(null)
      navigate('/login')
    },
  }

  const analystProps = {
    analystName: user?.role === 'analyst' ? user.name : 'Rafael Oliveira',
    analystEmail: user?.role === 'analyst' ? user.email : 'analista@libera.ai',
    onLogout: () => {
      setUser(null)
      navigate('/login')
    },
  }

  if (route === '/analyst' || route === '/analyst/dashboard') {
    return <AnalystDashboard {...analystProps} />
  }
  if (route === '/analyst/requests') return <AnalystRequestsPage {...analystProps} />
  if (route === '/analyst/audit') return <AuditPage {...analystProps} />
  if (route === '/analyst/profile') return <AnalystProfilePage {...analystProps} />
  if (/^\/analyst\/requests\/[^/]+\/proposal$/.test(route)) {
    const requestId = decodeURIComponent(route.split('/')[3])
    return <AnalystProposalPage {...analystProps} key={requestId} requestId={requestId} />
  }
  if (/^\/analyst\/requests\/[^/]+$/.test(route)) {
    const requestId = decodeURIComponent(route.split('/')[3])
    return <AnalystRequestDetailsPage {...analystProps} key={requestId} requestId={requestId} />
  }

  if (route === '/dashboard') return <Dashboard {...clientProps} />
  if (route === '/products') return <ProductsPage {...clientProps} />
  if (route === '/simulator') return <SimulatorPage {...clientProps} />
  if (route === '/application') return <ApplicationPage {...clientProps} />
  if (route === '/requests') return <RequestsPage {...clientProps} />
  if (route === '/profile') return <ProfilePage {...clientProps} />
  if (route.startsWith('/requests/')) {
    return <RequestDetailsPage {...clientProps} requestId={decodeURIComponent(route.slice('/requests/'.length))} />
  }

  return (
    <AuthPage
      mode={route === '/register' ? 'register' : 'login'}
      onNavigate={navigate}
      onAuthenticate={(name, email) => {
        const isAnalyst = route !== '/register'
          && email.trim().toLowerCase() === 'analista@libera.ai'
        const role = isAnalyst ? 'analyst' : 'client'
        const sessionName = isAnalyst
          ? 'Rafael Oliveira'
          : email.trim().toLowerCase() === 'cliente@libera.ai'
            ? 'Mariana Alves'
            : name

        setUser({ name: sessionName, email, role })
        navigate(isAnalyst ? '/analyst' : '/dashboard')
      }}
    />
  )
}

export default App
