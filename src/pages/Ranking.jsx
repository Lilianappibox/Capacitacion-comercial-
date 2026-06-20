import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { NIVELES, getNivel } from '../data/content'
import { Trophy, History, ChevronDown, ChevronUp, Award } from 'lucide-react'
import ModalDiploma from '../components/Diploma'

const POSICION_STYLES = [
  { bg: 'bg-yellow-400', text: 'text-gray-900', icon: '🥇' },
  { bg: 'bg-gray-300', text: 'text-gray-800', icon: '🥈' },
  { bg: 'bg-amber-600', text: 'text-white', icon: '🥉' },
]

const MESES_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

function formatMes(mesKey) {
  const [year, month] = mesKey.split('-')
  return `${MESES_ES[parseInt(month) - 1]} ${year}`
}

function TablaRanking({ lista, usuarioNombre }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {lista.map((r, i) => {
        const nivel = getNivel(r.puntos)
        const esMio = r.nombre === usuarioNombre
        return (
          <div key={r.email || r.nombre}
            className={`flex items-center gap-4 px-5 py-4 border-b border-gray-50 last:border-0
              ${esMio ? 'bg-orange-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
              ${i < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>
              {i < 3 ? POSICION_STYLES[i].icon : i + 1}
            </div>
            <div className="w-9 h-9 bg-pibox-purple rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {r.nombre.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm truncate ${esMio ? 'text-pibox-orange' : 'text-gray-800'}`}>
                {r.nombre} {esMio && '(Tú)'}
              </p>
              <p className="text-xs text-gray-400">{nivel.emoji} {nivel.nombre} · {r.completados || 0} módulos</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-bold text-pibox-orange">{r.puntos}</p>
              <p className="text-xs text-gray-400">pts</p>
            </div>
          </div>
        )
      })}
      {lista.length === 0 && (
        <div className="p-8 text-center text-gray-400 text-sm">Sin datos para este período.</div>
      )}
    </div>
  )
}

function MesHistorial({ entry, usuarioNombre }) {
  const [abierto, setAbierto] = useState(false)
  const [diplomaUsuario, setDiplomaUsuario] = useState(null)
  const sorted = [...entry.usuarios].sort((a, b) => b.puntos - a.puntos)
  const ganador = sorted[0]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setAbierto(!abierto)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-pibox-purple/10 rounded-xl flex items-center justify-center text-lg">📅</div>
          <div className="text-left">
            <p className="font-bold text-gray-800">{formatMes(entry.mes)}</p>
            <p className="text-xs text-gray-400">
              🏆 Líder: <span className="font-semibold text-pibox-orange">{ganador?.nombre?.split(' ')[0]}</span>
              {' '}· {ganador?.puntos} pts · {entry.usuarios.length} participantes
            </p>
          </div>
        </div>
        {abierto ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>

      {abierto && (
        <div className="px-5 pb-5">
          <div className="divide-y divide-gray-50 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {sorted.map((r, i) => {
              const nivel = getNivel(r.puntos)
              const esMio = r.nombre === usuarioNombre
              return (
                <div key={r.email || r.nombre}
                  className={`flex items-center gap-3 px-4 py-3 ${esMio ? 'bg-orange-50' : ''}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0
                    ${i < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>
                    {i < 3 ? ['🥇','🥈','🥉'][i] : i + 1}
                  </div>
                  <div className="w-8 h-8 bg-pibox-purple rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                    {r.nombre.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm truncate ${esMio ? 'text-pibox-orange' : 'text-gray-800'}`}>
                      {r.nombre}
                    </p>
                    <p className="text-xs text-gray-400">{nivel.emoji} {nivel.nombre}</p>
                  </div>
                  <div className="text-right flex-shrink-0 mr-3">
                    <p className="font-bold text-pibox-orange text-sm">{r.puntos} pts</p>
                  </div>
                  <button
                    onClick={() => setDiplomaUsuario({ ...r, posicion: i + 1 })}
                    className="flex items-center gap-1.5 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex-shrink-0"
                  >
                    <Award size={13} /> Diploma
                  </button>
                </div>
              )
            })}
            {sorted.length === 0 && (
              <div className="p-6 text-center text-gray-400 text-sm">Sin datos.</div>
            )}
          </div>
        </div>
      )}

      {diplomaUsuario && (
        <ModalDiploma
          usuario={diplomaUsuario.nombre}
          mes={entry.mes}
          puntos={diplomaUsuario.puntos}
          nivel={getNivel(diplomaUsuario.puntos).nombre}
          nivelEmoji={getNivel(diplomaUsuario.puntos).emoji}
          posicion={diplomaUsuario.posicion}
          onClose={() => setDiplomaUsuario(null)}
        />
      )}
    </div>
  )
}

export default function Ranking() {
  const { ranking, usuario, puntosTotales, historial, mesActual } = useApp()
  const [tab, setTab] = useState('actual')
  const miPos = ranking.findIndex(r => r.nombre === usuario?.nombre)

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🏆 Ranking de Conocimiento</h1>
        <p className="text-gray-500 text-sm mt-1">Los KAMs más preparados del equipo Pibox</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6 gap-1">
        <button onClick={() => setTab('actual')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all
            ${tab === 'actual' ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <Trophy size={15} /> {formatMes(mesActual)}
        </button>
        <button onClick={() => setTab('historial')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all
            ${tab === 'historial' ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <History size={15} /> Historial
          {historial.length > 0 && (
            <span className="bg-pibox-orange text-white text-xs px-1.5 py-0.5 rounded-full">{historial.length}</span>
          )}
        </button>
      </div>

      {tab === 'actual' && (
        <>
          {/* Top 3 */}
          {ranking.length >= 3 && (
            <div className="grid grid-cols-3 gap-3 mb-8">
              {ranking.slice(0, 3).map((r, i) => {
                const estilo = POSICION_STYLES[i]
                const nivel = getNivel(r.puntos)
                const esMio = r.nombre === usuario?.nombre
                return (
                  <div key={r.nombre}
                    className={`rounded-2xl p-4 text-center ${estilo.bg} ${estilo.text} relative shadow-lg
                      ${esMio ? 'ring-4 ring-pibox-orange' : ''} ${i === 0 ? 'transform -translate-y-2 scale-105' : ''}`}>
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
          )}

          <TablaRanking lista={ranking} usuarioNombre={usuario?.nombre} />

          {/* Reset info */}
          <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-center gap-2">
            <span className="text-lg">🔄</span>
            <p className="text-xs text-blue-600">Los puntos se reinician el <strong>1° de cada mes</strong>. El historial queda guardado abajo.</p>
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
                      <div className="h-1.5 rounded-full"
                        style={{ width: `${Math.min(100, (puntosTotales / n.min) * 100)}%`, background: n.color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'historial' && (
        <div>
          {historial.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
              <div className="text-5xl mb-3">📭</div>
              <p className="font-semibold text-gray-700">Sin historial aún</p>
              <p className="text-sm text-gray-400 mt-1">Aquí aparecerán los resultados de meses anteriores cuando se realice el primer cierre mensual.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {historial.map((entry, i) => (
                <MesHistorial key={entry.mes} entry={entry} usuarioNombre={usuario?.nombre} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
