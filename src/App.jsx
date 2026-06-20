import { useState, Component } from 'react'
import { AppProvider, useApp } from './context/AppContext'

class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(e) { return { error: e } }
  render() {
    if (this.state.error) return (
      <div style={{padding:20,background:'#fee',fontFamily:'monospace',whiteSpace:'pre-wrap',fontSize:12}}>
        <b>Error en render:</b>{'\n'}{this.state.error?.message}{'\n\n'}{this.state.error?.stack}
      </div>
    )
    return this.props.children
  }
}
import Layout from './components/Layout'
import Login from './pages/Login'
import Home from './pages/Home'
import Aprende from './pages/Aprende'
import Juega from './pages/Juega'
import Biblioteca from './pages/Biblioteca'
import Ranking from './pages/Ranking'
import Capsulas from './pages/Capsulas'
import Bot from './pages/Bot'
import Herramientas from './pages/Herramientas'
import Admin from './pages/Admin'
import Usuarios from './pages/Usuarios'
import Procesos from './pages/Procesos'

function AppContent() {
  const { usuario } = useApp()
  const [page, setPage] = useState('home')

  if (!usuario) return <Login />

  const pages = {
    home: <Home setPage={setPage} />,
    aprende: <Aprende />,
    juega: <Juega />,
    biblioteca: <Biblioteca />,
    ranking: <Ranking />,
    capsulas: <Capsulas />,
    bot: <Bot />,
    herramientas: <Herramientas />,
    procesos: <Procesos />,
    admin: <Admin />,
    usuarios: <Usuarios />,
  }

  return (
    <Layout page={page} setPage={setPage}>
      {pages[page] || pages.home}
    </Layout>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <ErrorBoundary>
          <AppContent />
        </ErrorBoundary>
      </AppProvider>
    </ErrorBoundary>
  )
}
