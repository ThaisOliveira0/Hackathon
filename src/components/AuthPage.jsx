import { useState } from 'react'
import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import '../auth.css'

function AuthField({ label, type, icon, name, autoComplete, minLength, children }) {
  const [visible, setVisible] = useState(false)
  const inputType = type === 'password' && visible ? 'text' : type

  return (
    <label className="auth-field">
      <span className="sr-only">{label}</span>
      <Icon name={icon} size={18} />
      <input
        name={name}
        type={inputType}
        placeholder={label}
        autoComplete={autoComplete}
        minLength={minLength}
        required
      />
      {type === 'password' && (
        <button
          className="password-toggle"
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
        >
          <Icon name={visible ? 'eye-off' : 'eye'} size={17} />
        </button>
      )}
      {children}
    </label>
  )
}

function AuthPage({ mode, onNavigate, onAuthenticate }) {
  const [notice, setNotice] = useState('')
  const isRegister = mode === 'register'

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email')).trim()

    if (isRegister && formData.get('password') !== formData.get('confirmPassword')) {
      setNotice('As senhas não coincidem. Confira e tente novamente.')
      return
    }

    const submittedName = String(formData.get('fullName') || email.split('@')[0])
    const formattedName = submittedName
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ')

    onAuthenticate(formattedName, email)
  }

  function switchMode(nextMode) {
    onNavigate(nextMode === 'register' ? '/register' : '/login')
    setNotice('')
  }

  return (
    <main className="auth-page" id="login">
      <div className={`auth-shell${isRegister ? ' auth-shell-register' : ''}`}>
        <section className="auth-showcase">
          <div className="showcase-sky" aria-hidden="true" />
          <div className="showcase-mountain showcase-mountain-back" aria-hidden="true" />
          <div className="showcase-mountain showcase-mountain-front" aria-hidden="true" />
          <div className="showcase-shine" aria-hidden="true" />
          <Brand className="auth-brand" href="/login" />
          <div className="showcase-caption">
            <span className="showcase-kicker">MAIS PERTO DOS SEUS PLANOS</span>
            <h2>{isRegister ? 'Crie sua conta' : 'Bem-vindo de volta!'}</h2>
            <p>
              {isRegister
                ? 'e comece a aproveitar todos os benefícios.'
                : 'Faça login e continue aproveitando os benefícios.'}
            </p>
            <div className="showcase-progress" aria-label="Etapa 1 de 3">
              <span className="is-current" />
              <span />
              <span />
            </div>
          </div>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-inner">
            <div className="auth-heading">
              <span className="mobile-auth-brand"><Brand href="/login" /></span>
              <p className="auth-eyebrow">{isRegister ? 'COMECE AGORA' : 'SUA JORNADA CONTINUA'}</p>
              <h1>{isRegister ? 'Cadastre-se' : 'Entrar'}</h1>
              <p className="auth-description">
                {isRegister
                  ? 'Preencha os dados abaixo para criar sua conta na Libera.ai.'
                  : 'Acesse sua conta no Libera.ai.'}
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {isRegister && (
                <AuthField
                  label="Nome completo"
                  type="text"
                  icon="user"
                  name="fullName"
                  autoComplete="name"
                />
              )}
              <AuthField
                label="E-mail"
                type="email"
                icon="mail"
                name="email"
                autoComplete="email"
              />
              <AuthField
                label="Senha"
                type="password"
                icon="lock"
                name="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                minLength={8}
              />
              {isRegister ? (
                <>
                  <AuthField
                    label="Confirmar senha"
                    type="password"
                    icon="lock"
                    name="confirmPassword"
                    autoComplete="new-password"
                    minLength={8}
                  />
                  <label className="terms-row">
                    <input type="checkbox" name="terms" required />
                    <span>
                      Eu concordo com os <a href="#termos">termos de uso</a> e
                      <br className="terms-break" /> <a href="#privacidade">política de privacidade</a>.
                    </span>
                  </label>
                </>
              ) : (
                <div className="auth-options">
                  <label className="remember-row">
                    <input type="checkbox" name="remember" />
                    <span>Lembrar-me</span>
                  </label>
                  <button
                    type="button"
                    className="auth-inline-link"
                    onClick={() => setNotice('A recuperação de senha poderá ser conectada ao serviço de autenticação.')}
                  >
                    Esqueceu sua senha?
                  </button>
                </div>
              )}

              {notice && <p className="auth-notice" role="status">{notice}</p>}

              <button className="auth-submit" type="submit">
                {isRegister ? 'Criar conta' : 'Entrar'}
              </button>
            </form>

            <div className="auth-divider"><span />ou<span /></div>

            <div className="social-auth">
              <button
                type="button"
                onClick={() => setNotice('O acesso com Google poderá ser conectado ao serviço de autenticação.')}
              >
                <span className="google-mark">G</span>
                <span>Entrar com Google</span>
              </button>
              <button
                type="button"
                onClick={() => setNotice('O acesso com Apple poderá ser conectado ao serviço de autenticação.')}
              >
                <svg className="apple-mark" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M16.4 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2 1 0 1.3-.6 2.5-.6 1.1 0 1.5.6 2.5.6s1.6-1 2.3-2a9 9 0 0 0 1.1-2.2 3.4 3.4 0 0 1-1.9-3.1ZM14.5 6.8a3.6 3.6 0 0 0 .8-2.6 3.7 3.7 0 0 0-2.4 1.2 3.4 3.4 0 0 0-.8 2.5 3.1 3.1 0 0 0 2.4-1.1Z" />
                </svg>
                <span>Entrar com Apple</span>
              </button>
            </div>

            <p className="auth-switch">
              {isRegister ? 'Já tem uma conta?' : 'Não tem uma conta?'}
              {' '}
              <button
                type="button"
                onClick={() => switchMode(isRegister ? 'login' : 'register')}
              >
                {isRegister ? 'Entrar' : 'Cadastre-se'}
              </button>
            </p>
            <p className="demo-caption">Protótipo visual — autenticação ainda não conectada.</p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AuthPage
