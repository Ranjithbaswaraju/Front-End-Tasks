import { Component, createContext, useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './App.css'

const ThemeContext = createContext()

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('The demo component crashed:', error)
  }

  reset = () => this.setState({ hasError: false })

  render() {
    if (this.state.hasError) {
      return (
        <section className="crash-card fallback" aria-live="assertive">
          <span className="fallback-icon">!</span>
          <div>
            <p className="eyebrow">Something went wrong</p>
            <h2>This section needs a fresh start.</h2>
            <p>Don’t worry — the rest of your settings are still safe.</p>
          </div>
          <button className="secondary-button" onClick={this.reset}>Try again</button>
        </section>
      )
    }
    return this.props.children
  }
}

function NotificationModal({ onClose }) {
  useEffect(() => {
    console.log('Notification modal opened')
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [onClose])

  return createPortal(
    <div className="modal-backdrop" role="presentation">
      <section className="notification-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-icon">✦</div>
        <button className="icon-button" onClick={onClose} aria-label="Close notification">×</button>
        <p className="eyebrow">New notification</p>
        <h2 id="modal-title">You’re all caught up!</h2>
        <p>Your preferences have been saved. This message will close automatically in 5 seconds.</p>
        <button className="primary-button modal-close" onClick={onClose}>Close notification</button>
      </section>
    </div>,
    document.getElementById('modal-root'),
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
      <span className="toggle-track"><span className="toggle-thumb">{theme === 'light' ? '☀' : '☾'}</span></span>
      <span>{theme === 'light' ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}

function ControlledForm() {
  const [details, setDetails] = useState({ name: '', email: '' })
  const [message, setMessage] = useState('')
  const update = (event) => setDetails({ ...details, [event.target.name]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    setMessage(`Thanks, ${details.name || 'friend'}! Your controlled form was submitted.`)
  }
  return (
    <section className="form-card">
      <div className="card-heading"><span className="number">01</span><div><p className="eyebrow">React state</p><h2>Controlled form</h2></div></div>
      <p className="description">Every field value is managed by <code>useState</code>.</p>
      <form onSubmit={submit}>
        <label>Full name<input name="name" value={details.name} onChange={update} placeholder="Alex Morgan" required /></label>
        <label>Email address<input type="email" name="email" value={details.email} onChange={update} placeholder="alex@example.com" required /></label>
        <button className="primary-button" type="submit">Save profile <span>→</span></button>
      </form>
      {message && <p className="form-message">✓ {message}</p>}
    </section>
  )
}

function UncontrolledForm() {
  const usernameRef = useRef(null)
  const passwordRef = useRef(null)
  const [message, setMessage] = useState('')
  const submit = (event) => {
    event.preventDefault()
    setMessage(`Credentials for ${usernameRef.current.value} received.`)
    event.currentTarget.reset()
  }
  return (
    <section className="form-card">
      <div className="card-heading"><span className="number">02</span><div><p className="eyebrow">Refs</p><h2>Uncontrolled form</h2></div></div>
      <p className="description">Values are read directly from <code>useRef</code> on submit.</p>
      <form onSubmit={submit}>
        <label>Username<input ref={usernameRef} placeholder="alexm" required /></label>
        <label>Password<input ref={passwordRef} type="password" placeholder="••••••••" minLength="4" required /></label>
        <button className="dark-button" type="submit">Submit credentials <span>→</span></button>
      </form>
      {message && <p className="form-message">✓ {message}</p>}
    </section>
  )
}

function CrashDemo() {
  const [shouldCrash, setShouldCrash] = useState(false)
  if (shouldCrash) throw new Error('Intentional demo error')
  return <section className="crash-card"><div><p className="eyebrow">Error boundary</p><h2>Test the safety net</h2><p>Trigger a deliberate error to see the fallback UI in action.</p></div><button className="crash-button" onClick={() => setShouldCrash(true)}>⚠ Crash app</button></section>
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('notification-theme') || 'light')
  const [modalOpen, setModalOpen] = useState(false)
  useEffect(() => localStorage.setItem('notification-theme', theme), [theme])
  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <main className={`app ${theme}`}>
        <div className="shell">
          <header><div className="brand"><span className="brand-mark">N</span><span>notify<span>space</span></span></div><ThemeToggle /></header>
          <section className="hero"><div><p className="eyebrow">Day 03 · React patterns</p><h1>Your notification<br /><em>control center.</em></h1><p className="hero-copy">A small, practical playground for portals, state, refs, context, and resilient UI.</p><button className="primary-button notify-button" onClick={() => setModalOpen(true)}><span className="bell">♢</span> Show notification</button></div><div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="message-bubble"><span>✦</span><div><strong>Preferences saved</strong><small>Just now</small></div></div></div></section>
          <section className="forms-grid"><ControlledForm /><UncontrolledForm /></section>
          <ErrorBoundary><CrashDemo /></ErrorBoundary>
          <footer><span>Built with React</span><span>Portals · Context · Effects · Refs</span></footer>
        </div>
        {modalOpen && <NotificationModal onClose={() => setModalOpen(false)} />}
      </main>
    </ThemeContext.Provider>
  )
}

export default App
