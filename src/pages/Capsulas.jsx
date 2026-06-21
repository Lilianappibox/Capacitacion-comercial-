import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Zap, Plus, X, Clock, CheckCircle, XCircle, Send } from 'lucide-react'

const COLORES = [
  'from-pibox-orange to-orange-400',
  'from-pibox-purple to-pibox-purple-light',
  'from-teal-500 to-teal-400',
  'from-blue-600 to-blue-500',
  'from-green-600 to-green-500',
  'from-rose-500 to-pink-500',
  'from-amber-500 to-yellow-400',
  'from-indigo-600 to-indigo-500',
]

const EMOJIS = ['⚡','💡','🚀','🎯','📦','🏆','💼','🌟','🔑','📊','💰','🤝']

const ESTADO_CONFIG = {
  pendiente: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200', label: 'En revisión' },
  aprobada:  { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50 border-green-200', label: 'Aprobada ✓' },
  rechazada: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-50 border-red-200', label: 'No aprobada' },
}

function ModalPropuesta({ onClose, onEnviar }) {
  const [form, setForm] = useState({ titulo: '', contenido: '', categoria: '', emoji: '⚡' })
  const [enviando, setEnviando] = useState(false)

  const handleEnviar = () => {
    if (!form.titulo.trim() || !form.contenido.trim()) return
    setEnviando(true)
    onEnviar(form)
    setTimeout(() => { onClose(); setEnviando(false) }, 500)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <p className="font-bold text-gray-800">Proponer cápsula de conocimiento</p>
            <p className="text-xs text-gray-400 mt-0.5">El administrador revisará y aprobará tu aporte</p>
          </div>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>

        <div className="p-6 space-y-4">
          {/* Emoji selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-2">Icono</label>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map(e => (
                <button key={e} onClick={() => setForm(f => ({ ...f, emoji: e }))}
                  className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all
                    ${form.emoji === e ? 'bg-pibox-purple text-white scale-110 shadow-md' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Título *</label>
            <input value={form.titulo} onChange={e => setForm(f => ({ ...f, titulo: e.target.value }))}
              placeholder="ej: Cómo manejar objeciones de precio"
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Categoría</label>
            <input value={form.categoria} onChange={e => setForm(f => ({ ...f, categoria: e.target.value }))}
              placeholder="ej: Estrategia, Negociación, Producto..."
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Contenido del dato / consejo *</label>
            <textarea value={form.contenido} onChange={e => setForm(f => ({ ...f, contenido: e.target.value }))}
              placeholder="Comparte tu conocimiento de campo, un tip que te haya funcionado o un dato valioso para el equipo..."
              rows={4}
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange resize-none" />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-3 flex items-start gap-2">
            <span className="text-lg">⭐</span>
            <p className="text-xs text-yellow-700">Si tu cápsula es aprobada, recibirás <strong>75 puntos bonus</strong> y tu aporte quedará publicado en la plataforma para todo el equipo.</p>
          </div>
        </div>

        <div className="px-6 pb-5 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
            Cancelar
          </button>
          <button onClick={handleEnviar} disabled={!form.titulo.trim() || !form.contenido.trim() || enviando}
            className="flex-1 flex items-center justify-center gap-2 bg-pibox-purple text-white font-bold py-2.5 rounded-xl hover:bg-pibox-purple-dark disabled:opacity-50 transition-all">
            <Send size={16} /> {enviando ? 'Enviando...' : 'Enviar propuesta'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Capsulas() {
  const { capsulas: CAPSULAS, isAdmin, usuario, propuestas, enviarPropuesta, PUNTOS_CAPSULA_BONUS } = useApp()
  const [activa, setActiva] = useState(null)
  const [modalPropuesta, setModalPropuesta] = useState(false)

  const misPropuestas = propuestas.filter(p => p.autorEmail === usuario?.email)
  const pendientesCount = propuestas.filter(p => p.estado === 'pendiente').length

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">⚡ Cápsulas de Conocimiento</h1>
          <p className="text-gray-500 text-sm mt-1">Datos curiosos y estratégicos para dominar el mundo Pibox</p>
        </div>
        {!isAdmin && (
          <button onClick={() => setModalPropuesta(true)}
            className="flex items-center gap-2 bg-pibox-orange text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:opacity-90 transition-all flex-shrink-0">
            <Plus size={16} /> Proponer
          </button>
        )}
        {isAdmin && pendientesCount > 0 && (
          <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1.5 rounded-full border border-yellow-200">
            ⏳ {pendientesCount} pendiente{pendientesCount > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Mis propuestas (solo KAM) */}
      {!isAdmin && misPropuestas.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-gray-600 mb-3">Mis propuestas enviadas</h2>
          <div className="space-y-2">
            {misPropuestas.map(p => {
              const cfg = ESTADO_CONFIG[p.estado]
              const Icon = cfg.icon
              return (
                <div key={p.id} className={`flex items-start gap-3 p-4 rounded-xl border ${cfg.bg}`}>
                  <Icon size={18} className={`${cfg.color} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-sm text-gray-800">{p.emoji} {p.titulo}</p>
                      <span className={`text-xs font-semibold ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    {p.estado === 'rechazada' && p.motivo && (
                      <p className="text-xs text-red-500 mt-1">Motivo: {p.motivo}</p>
                    )}
                    {p.estado === 'aprobada' && (
                      <p className="text-xs text-green-600 mt-1">+{PUNTOS_CAPSULA_BONUS} puntos bonus acreditados 🎉</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">{p.fecha}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Grid de cápsulas */}
      <div className="grid md:grid-cols-2 gap-4">
        {CAPSULAS.map((cap, i) => (
          <button key={cap.id} onClick={() => setActiva(activa?.id === cap.id ? null : cap)} className="text-left group">
            <div className={`bg-gradient-to-br ${COLORES[i % COLORES.length]} rounded-2xl p-6 text-white shadow-lg
              hover:shadow-xl transition-all hover:-translate-y-0.5 group-hover:scale-[1.01]`}>
              <div className="text-4xl mb-3">{cap.emoji}</div>
              <span className="text-xs font-semibold bg-white/20 px-2 py-0.5 rounded-full">{cap.categoria}</span>
              <h3 className="font-bold text-base mt-3 mb-2">{cap.titulo}</h3>
              {activa?.id === cap.id ? (
                <p className="text-sm text-white/90 leading-relaxed slide-up">{cap.dato}</p>
              ) : (
                <p className="text-sm text-white/60 leading-relaxed line-clamp-2">{cap.dato}</p>
              )}
              <p className="text-xs text-white/50 mt-3 font-medium">
                {activa?.id === cap.id ? '▲ Cerrar' : '▼ Leer más'}
              </p>
            </div>
          </button>
        ))}
      </div>

      {!isAdmin && (
        <div className="mt-8 bg-pibox-purple rounded-2xl p-6 text-white text-center">
          <Zap size={32} className="mx-auto mb-3 text-pibox-orange" />
          <h3 className="font-bold text-lg mb-2">¿Tienes un dato valioso del campo?</h3>
          <p className="text-sm text-white/70 leading-relaxed mb-4">
            Comparte tu experiencia con el equipo. Si tu cápsula es aprobada, ganas <strong className="text-pibox-orange">{PUNTOS_CAPSULA_BONUS} puntos bonus</strong> y quedas como aportante oficial del conocimiento.
          </p>
          <button onClick={() => setModalPropuesta(true)}
            className="bg-pibox-orange text-white font-bold px-6 py-2.5 rounded-xl hover:opacity-90 transition-all">
            ⚡ Proponer cápsula
          </button>
        </div>
      )}

      {modalPropuesta && (
        <ModalPropuesta
          onClose={() => setModalPropuesta(false)}
          onEnviar={(datos) => { enviarPropuesta(datos); setModalPropuesta(false) }}
        />
      )}
    </div>
  )
}
