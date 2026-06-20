import { useApp } from '../context/AppContext'
import { NIVELES, getNivel } from '../data/content'
import { Trophy, Zap, BookOpen, Target, TrendingUp, Star } from 'lucide-react'

export default function Home({ setPage }) {
  const { usuario, puntosTotales, nivel, progreso, ranking, modulos: MODULES, guiones: GUIONES, capsulas: CAPSULAS } = useApp()
  const completados = Object.keys(progreso).length
  const total = MODULES.length + GUIONES.length
  const capsulaHoy = CAPSULAS[new Date().getDate() % CAPSULAS.length]
  const miPosicion = ranking.findIndex(r => r.nombre === usuario?.nombre) + 1
  const nivelSiguiente = NIVELES.find(n => n.min > puntosTotales)

  const stats = [
    { label: 'Puntos', valor: puntosTotales, icon: Star, color: 'text-pibox-orange', bg: 'bg-orange-50' },
    { label: 'Módulos completados', valor: completados, icon: BookOpen, color: 'text-pibox-purple', bg: 'bg-purple-50' },
    { label: 'Posición en ranking', valor: miPosicion > 0 ? `#${miPosicion}` : 'N/A', icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { label: 'Nivel actual', valor: nivel.nombre, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
  ]

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          ¡Hola, {usuario?.nombre?.split(' ')[0]}! {nivel.emoji}
        </h1>
        <p className="text-gray-500 text-sm mt-1">Bienvenida a tu academia de entrenamiento comercial Pibox</p>
      </div>

      {/* Progress bar to next level */}
      {nivelSiguiente && (
        <div className="bg-gradient-to-r from-pibox-purple to-pibox-purple-light rounded-2xl p-5 text-white mb-6 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-white/70">Nivel actual</p>
              <p className="font-bold text-lg">{nivel.emoji} {nivel.nombre}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/70">Siguiente nivel</p>
              <p className="font-bold">{NIVELES.find(n => n.min > puntosTotales)?.emoji} {nivelSiguiente.nombre}</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-full h-3">
            <div
              className="bg-pibox-orange h-3 rounded-full transition-all"
              style={{ width: `${Math.min(100, ((puntosTotales - nivel.min) / (nivelSiguiente.min - nivel.min)) * 100)}%` }}
            />
          </div>
          <p className="text-xs text-white/60 mt-2">
            {nivelSiguiente.min - puntosTotales} puntos para {nivelSiguiente.nombre}
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map(({ label, valor, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <p className={`text-xl font-bold ${color}`}>{valor}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Cápsula del día */}
      <div className="bg-gradient-to-r from-pibox-orange to-orange-400 rounded-2xl p-5 text-white mb-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="text-4xl">{capsulaHoy.emoji}</div>
          <div>
            <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">💡 Cápsula del día</p>
            <p className="font-bold text-base mb-1">{capsulaHoy.titulo}</p>
            <p className="text-sm text-white/90 leading-relaxed">{capsulaHoy.dato}</p>
          </div>
        </div>
        <button
          onClick={() => setPage('capsulas')}
          className="mt-3 text-xs font-semibold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all"
        >
          Ver todas las cápsulas →
        </button>
      </div>

      {/* Quick access */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Iniciar capacitación', emoji: '📚', page: 'aprende', color: 'bg-pibox-purple text-white' },
          { label: 'Jugar trivia', emoji: '🎮', page: 'juega', color: 'bg-pibox-orange text-white' },
          { label: 'Ver ranking', emoji: '🏆', page: 'ranking', color: 'bg-yellow-400 text-gray-800' },
          { label: 'Herramientas', emoji: '🛠️', page: 'herramientas', color: 'bg-green-500 text-white' },
        ].map(item => (
          <button
            key={item.page}
            onClick={() => setPage(item.page)}
            className={`${item.color} rounded-2xl p-4 text-left font-semibold text-sm shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5`}
          >
            <div className="text-2xl mb-2">{item.emoji}</div>
            {item.label}
          </button>
        ))}
      </div>

      {/* Módulos pendientes */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-800">Módulos de producto</h2>
          <button onClick={() => setPage('aprende')} className="text-pibox-orange text-sm font-semibold hover:underline">
            Ver todos →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {MODULES.slice(0, 6).map(m => {
            const done = !!progreso[m.id]
            return (
              <button
                key={m.id}
                onClick={() => setPage('aprende')}
                className={`p-3 rounded-xl border-2 text-left transition-all hover:shadow-sm
                  ${done ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50 hover:border-pibox-orange/30'}`}
              >
                <div className="text-xl mb-1">{m.emoji}</div>
                <p className="text-xs font-semibold text-gray-700 leading-tight">{m.titulo}</p>
                {done && <p className="text-xs text-green-600 mt-1 font-medium">✓ Completado</p>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
