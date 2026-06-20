import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { getNivel } from '../data/content'
import { getHero } from '../data/usuarios'
import {
  Home, BookOpen, Gamepad2, Library, Trophy, Zap,
  MessageSquare, Wrench, Settings, Users, LogOut, Menu, X, ChevronRight, GitBranch
} from 'lucide-react'

const NAV = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'aprende', label: 'Aprende', icon: BookOpen },
  { id: 'juega', label: 'Juega', icon: Gamepad2 },
  { id: 'biblioteca', label: 'Biblioteca', icon: Library },
  { id: 'procesos', label: 'Procesos', icon: GitBranch },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
  { id: 'capsulas', label: 'Cápsulas', icon: Zap },
  { id: 'bot', label: 'PiBot', icon: MessageSquare },
  { id: 'herramientas', label: 'Herramientas', icon: Wrench },
]

export default function Layout({ page, setPage, children }) {
  const { usuario, puntosTotales, nivel, logout, isAdmin } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-pibox-purple text-white shadow-xl">
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src="/logo-pibox-blanco.png" alt="Pibox" className="h-8" />
            <div className="text-xs text-white/60 leading-tight">Academia<br/>Comercial</div>
          </div>
        </div>

        {/* User card */}
        <div className="p-4 mx-3 mt-3 bg-white/10 rounded-xl">
          <div className="flex items-center gap-3">
            {(() => { const h = getHero(usuario?.avatar); return (
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: h.bg }}>
                {h.emoji}
              </div>
            )})()}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-semibold text-sm truncate">{usuario?.nombre}</p>
                {usuario?.rol === 'admin' && (
                  <span className="text-xs bg-yellow-400/20 text-yellow-300 px-1.5 py-0.5 rounded font-semibold flex-shrink-0">Admin</span>
                )}
              </div>
              <p className="text-xs text-white/60">{nivel.emoji} {nivel.nombre} · {puntosTotales} pts</p>
            </div>
          </div>
          <div className="mt-3 bg-white/10 rounded-full h-1.5">
            <div
              className="bg-pibox-orange h-1.5 rounded-full transition-all"
              style={{ width: `${Math.min(100, (puntosTotales % 200) / 2)}%` }}
            />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 mt-2 space-y-0.5">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                ${page === id
                  ? 'bg-pibox-orange text-white shadow-md'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
          {isAdmin && (
            <>
              <div className="px-3 pt-3 pb-1">
                <p className="text-xs text-white/30 font-semibold uppercase tracking-wider">Administración</p>
              </div>
              <button
                onClick={() => setPage('usuarios')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${page === 'usuarios' ? 'bg-yellow-400 text-gray-900 shadow-md' : 'text-yellow-300 hover:bg-white/10'}`}
              >
                <Users size={18} />
                Usuarios
              </button>
              <button
                onClick={() => setPage('admin')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${page === 'admin' ? 'bg-yellow-400 text-gray-900 shadow-md' : 'text-yellow-300 hover:bg-white/10'}`}
              >
                <Settings size={18} />
                Admin Panel
              </button>
            </>
          )}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            <LogOut size={18} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-pibox-purple text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <img src="/logo-pibox-blanco.png" alt="Pibox" className="h-7" />
          <span className="text-xs text-white/60">Academia</span>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-pibox-purple text-white pt-16 px-4 overflow-auto">
          <div className="space-y-1 mt-4">
            {NAV.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { setPage(id); setMenuOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left
                  ${page === id ? 'bg-pibox-orange text-white' : 'text-white/70'}`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
                <ChevronRight size={16} className="ml-auto opacity-50" />
              </button>
            ))}
          </div>
          {isAdmin && (
            <div className="mt-2 space-y-1 border-t border-white/10 pt-2">
              {[{ id: 'usuarios', label: 'Usuarios', icon: Users }, { id: 'admin', label: 'Admin Panel', icon: Settings }].map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => { setPage(id); setMenuOpen(false) }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-yellow-300">
                  <Icon size={20} /><span className="font-medium">{label}</span>
                  <ChevronRight size={16} className="ml-auto opacity-50" />
                </button>
              ))}
            </div>
          )}
          <button onClick={logout} className="mt-6 flex items-center gap-2 text-white/50 px-4 py-3">
            <LogOut size={18} /> Cerrar sesión
          </button>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto md:pt-0 pt-14">
        {children}
      </main>
    </div>
  )
}
