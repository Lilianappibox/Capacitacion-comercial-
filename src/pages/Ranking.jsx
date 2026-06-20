import { useApp } from '../context/AppContext'
import { NIVELES, getNivel } from '../data/content'
import { Trophy, Star, Medal } from 'lucide-react'

const POSICION_STYLES = [
  { bg: 'bg-yellow-400', text: 'text-gray-900', icon: '🥇', label: '1er' },
  { bg: 'bg-gray-300', text: 'text-gray-800', icon: '🥈', label: '2do' },
  { bg: 'bg-amber-600', text: 'text-white', icon: '🥉', label: '3er' },
]

export default function Ranking() {
  const { ranking, usuario, puntosTotales } = useApp()
  const miPos = ranking.findIndex(r => r.nombre === usuario?.nombre)

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🏆 Ranking de Conocimiento</h1>
        <p className="text-gray-500 text-sm mt-1">Los KAMs más preparados del equipo Pibox</p>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {ranking.slice(0, 3).map((r, i) => {
          const estilo = POSICION_STYLES[i]
          const nivel = getNivel(r.puntos)
          const esMio = r.nombre === usuario?.nombre
          return (
            <div
              key={r.nombre}
              className={`rounded-2xl p-4 text-center ${estilo.bg} ${estilo.text} relative shadow-lg
                ${esMio ? 'ring-4 ring-pibox-orange' : ''} ${i === 0 ? 'transform -translate-y-2 scale-105' : ''}`}
            >
              <div className="text-3xl mb-2">{estilo.icon}</div>
              <p className="font-bold text-sm leading-tight">{r.nombre.split(' ')[0]}</p>
              <p className="font-bold text-xl mt-1">{r.puntos}</p>
              <p className="text-xs opacity-70">puntos</p>
              <p className="text-xs mt-1">{nivel.emoji} {nivel.nombre}</p>
              {esMio && (
                <div className="absolute -top-2 -right-2 bg-pibox-orange text-white text-xs px-2 py-0.5 rounded-full font-bold">Tú</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Resto del ranking */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {ranking.map((r, i) => {
          const nivel = getNivel(r.puntos)
          const esMio = r.nombre === usuario?.nombre
          return (
            <div
              key={r.nombre}
              className={`flex items-center gap-4 px-5 py-4 border-b border-gray-50 last:border-0
                ${esMio ? 'bg-orange-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                ${i < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>
                {i + 1}
              </div>
              <div className="w-9 h-9 bg-pibox-purple rounded-full flex items-center justify-center text-white font-bold text-sm">
                {r.nombre.charAt(0)}
              </div>
              <div className="flex-1">
                <p className={`font-semibold text-sm ${esMio ? 'text-pibox-orange' : 'text-gray-800'}`}>
                  {r.nombre} {esMio && '(Tú)'}
                </p>
                <p className="text-xs text-gray-400">{nivel.emoji} {nivel.nombre} · {r.completados || 0} módulos</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-pibox-orange">{r.puntos}</p>
                <p className="text-xs text-gray-400">pts</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Niveles */}
      <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <h2 className="font-bold text-gray-800 mb-4">📊 Sistema de Niveles</h2>
        <div className="space-y-3">
          {NIVELES.map(n => (
            <div key={n.nombre} className="flex items-center gap-3">
              <div className="text-2xl">{n.emoji}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sm text-gray-700">{n.nombre}</p>
                  <p className="text-xs text-gray-400">{n.min}+ pts</p>
                </div>
                <div className="bg-gray-100 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${Math.min(100, (puntosTotales / n.min) * 100)}%`, background: n.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
