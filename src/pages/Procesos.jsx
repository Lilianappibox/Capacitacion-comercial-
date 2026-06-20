import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import {
  GitBranch, Plus, Pencil, Trash2, X, Check, ChevronDown, ChevronUp,
  CheckCircle2, Circle, MessageSquare, Award, Lock, Save, GripVertical, Star
} from 'lucide-react'

const PUNTOS_FLUJO = 150

// ── Admin: modal crear/editar flujo ──────────────────────────────────────────
function ModalFlujo({ flujo, onClose, onGuardar }) {
  const esEdicion = !!flujo
  const [nombre, setNombre] = useState(flujo?.nombre || '')
  const [descripcion, setDescripcion] = useState(flujo?.descripcion || '')
  const [pasos, setPasos] = useState(flujo?.pasos || [{ id: 1, texto: '' }])
  const [error, setError] = useState('')

  const agregarPaso = () => setPasos(prev => [...prev, { id: Date.now(), texto: '' }])
  const eliminarPaso = (id) => setPasos(prev => prev.filter(p => p.id !== id))
  const editarPaso = (id, texto) => setPasos(prev => prev.map(p => p.id === id ? { ...p, texto } : p))

  const guardar = () => {
    if (!nombre.trim()) { setError('El nombre del flujo es obligatorio'); return }
    const pasosValidos = pasos.filter(p => p.texto.trim())
    if (pasosValidos.length < 2) { setError('Agrega al menos 2 pasos'); return }
    onGuardar({ nombre: nombre.trim(), descripcion: descripcion.trim(), pasos: pasosValidos })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl my-4" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-pibox-purple/10 rounded-xl flex items-center justify-center">
              <GitBranch size={16} className="text-pibox-purple" />
            </div>
            <h2 className="font-bold text-gray-800">{esEdicion ? 'Editar flujo' : 'Nuevo flujo de proceso'}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>

        <div className="p-5 space-y-4 max-h-[70vh] overflow-auto">
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">Nombre del flujo *</label>
            <input value={nombre} onChange={e => setNombre(e.target.value)}
              placeholder="Ej: Cliente Nuevo Pibox"
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">Descripción</label>
            <input value={descripcion} onChange={e => setDescripcion(e.target.value)}
              placeholder="¿Cuándo se usa este flujo?"
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-gray-500">Pasos del flujo *</label>
              <button onClick={agregarPaso} className="text-xs text-pibox-orange font-semibold flex items-center gap-1 hover:underline">
                <Plus size={13} /> Agregar paso
              </button>
            </div>
            <div className="space-y-2">
              {pasos.map((paso, i) => (
                <div key={paso.id} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-pibox-purple/10 text-pibox-purple text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <input
                    value={paso.texto}
                    onChange={e => editarPaso(paso.id, e.target.value)}
                    placeholder={`Paso ${i + 1}...`}
                    className="flex-1 border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange"
                  />
                  {pasos.length > 1 && (
                    <button onClick={() => eliminarPaso(paso.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-300 hover:text-red-400 transition-all">
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">{error}</p>}
        </div>

        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">Cancelar</button>
          <button onClick={guardar} className="flex-1 bg-pibox-orange text-white font-bold py-2.5 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all flex items-center justify-center gap-2">
            <Save size={14} /> {esEdicion ? 'Guardar cambios' : 'Crear flujo'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── KAM: card de flujo con checklist + feedback ───────────────────────────────
function FlujoKAM({ flujo, progreso, onActualizar, onPuntosGanados }) {
  const [abierto, setAbierto] = useState(false)
  const [feedback, setFeedback] = useState(progreso?.feedbacks || [])
  const [nuevoFeedback, setNuevoFeedback] = useState('')
  const pasosMarcados = progreso?.pasosMarcados || []
  const yaGanoPuntos = progreso?.puntosGanados || false

  const totalPasos = flujo.pasos.length
  const marcados = pasosMarcados.length
  const todosListos = marcados === totalPasos
  const feedbacksNecesarios = 3
  const feedbackCompleto = feedback.length >= feedbacksNecesarios
  const listo = todosListos && feedbackCompleto && !yaGanoPuntos

  const togglePaso = (id) => {
    const nuevos = pasosMarcados.includes(id)
      ? pasosMarcados.filter(p => p !== id)
      : [...pasosMarcados, id]
    onActualizar(flujo.id, { pasosMarcados: nuevos, feedbacks: feedback, puntosGanados: yaGanoPuntos })
  }

  const agregarFeedback = () => {
    if (!nuevoFeedback.trim() || feedback.length >= feedbacksNecesarios) return
    const nuevos = [...feedback, { texto: nuevoFeedback.trim(), fecha: new Date().toLocaleDateString('es-CO') }]
    setFeedback(nuevos)
    setNuevoFeedback('')
    onActualizar(flujo.id, { pasosMarcados, feedbacks: nuevos, puntosGanados: yaGanoPuntos })
  }

  const reclamarPuntos = () => {
    onActualizar(flujo.id, { pasosMarcados, feedbacks: feedback, puntosGanados: true })
    onPuntosGanados(PUNTOS_FLUJO)
  }

  const pct = totalPasos > 0 ? Math.round((marcados / totalPasos) * 100) : 0

  return (
    <div className={`bg-white rounded-2xl border shadow-sm transition-all ${yaGanoPuntos ? 'border-green-200' : 'border-gray-100'}`}>
      {/* Header */}
      <button className="w-full text-left p-5" onClick={() => setAbierto(v => !v)}>
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${yaGanoPuntos ? 'bg-green-100' : 'bg-pibox-purple/10'}`}>
            {yaGanoPuntos ? <Award size={18} className="text-green-600" /> : <GitBranch size={18} className="text-pibox-purple" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-gray-800 text-sm">{flujo.nombre}</h3>
              {yaGanoPuntos && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">✅ +{PUNTOS_FLUJO} pts</span>}
            </div>
            {flujo.descripcion && <p className="text-xs text-gray-500 mt-0.5">{flujo.descripcion}</p>}
            <div className="flex items-center gap-3 mt-2">
              <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                <div className="bg-pibox-orange h-1.5 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-xs text-gray-500 flex-shrink-0">{marcados}/{totalPasos} pasos</span>
            </div>
          </div>
          {abierto ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0 mt-1" /> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0 mt-1" />}
        </div>
      </button>

      {abierto && (
        <div className="px-5 pb-5 border-t border-gray-50 pt-4 space-y-5">
          {/* Pasos */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Pasos del flujo</p>
            <div className="space-y-2">
              {flujo.pasos.map((paso, i) => {
                const marcado = pasosMarcados.includes(paso.id)
                return (
                  <button
                    key={paso.id}
                    onClick={() => !yaGanoPuntos && togglePaso(paso.id)}
                    disabled={yaGanoPuntos}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all
                      ${marcado ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-100 hover:border-gray-200'}
                      ${yaGanoPuntos ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    {marcado
                      ? <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                      : <Circle size={18} className="text-gray-300 flex-shrink-0" />
                    }
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-xs font-bold text-gray-400 flex-shrink-0">{i + 1}</span>
                      <span className={`text-sm ${marcado ? 'text-green-700 line-through' : 'text-gray-700'}`}>{paso.texto}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Feedback section */}
          <div className={`rounded-xl border p-4 ${todosListos ? 'border-blue-100 bg-blue-50/50' : 'border-gray-100 bg-gray-50 opacity-60'}`}>
            <div className="flex items-center gap-2 mb-3">
              {todosListos ? <MessageSquare size={15} className="text-pibox-purple" /> : <Lock size={15} className="text-gray-400" />}
              <p className="text-xs font-semibold text-gray-700">
                {todosListos ? 'Feedback práctico' : 'Completa todos los pasos para desbloquear'}
              </p>
              <span className="ml-auto text-xs text-gray-500">{feedback.length}/{feedbacksNecesarios} situaciones</span>
            </div>

            {todosListos && (
              <>
                {feedback.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 mb-2 bg-white rounded-lg p-3 border border-blue-100">
                    <Star size={13} className="text-pibox-orange mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700">{f.texto}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{f.fecha}</p>
                    </div>
                  </div>
                ))}

                {feedback.length < feedbacksNecesarios && !yaGanoPuntos && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500 mb-2">Describe una situación real con un cliente donde usaste este flujo:</p>
                    <textarea
                      value={nuevoFeedback}
                      onChange={e => setNuevoFeedback(e.target.value)}
                      placeholder="Ej: Con el cliente Supertiendas Exito, realicé los pasos 1 al 4 y logré..."
                      rows={3}
                      className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange resize-none"
                    />
                    <button
                      onClick={agregarFeedback}
                      disabled={!nuevoFeedback.trim()}
                      className="mt-2 text-xs font-bold px-4 py-2 bg-pibox-purple text-white rounded-xl hover:bg-pibox-purple-dark transition-all disabled:opacity-40"
                    >
                      Agregar situación ({feedback.length + 1}/{feedbacksNecesarios})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Botón reclamar puntos */}
          {listo && (
            <button
              onClick={reclamarPuntos}
              className="w-full bg-gradient-to-r from-pibox-orange to-pibox-orange-dark text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-pibox-orange/20"
            >
              <Award size={18} /> ¡Reclamar {PUNTOS_FLUJO} puntos!
            </button>
          )}

          {yaGanoPuntos && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-green-700 font-bold text-sm">🏆 ¡Flujo completado!</p>
              <p className="text-green-600 text-xs mt-1">Ganaste {PUNTOS_FLUJO} puntos por dominar este proceso</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Admin: card de flujo ──────────────────────────────────────────────────────
function FlujoAdmin({ flujo, onEditar, onEliminar }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-4 p-5">
        <div className="w-10 h-10 bg-pibox-purple/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <GitBranch size={18} className="text-pibox-purple" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-800 text-sm">{flujo.nombre}</p>
          {flujo.descripcion && <p className="text-xs text-gray-500 mt-0.5 truncate">{flujo.descripcion}</p>}
          <p className="text-xs text-pibox-orange mt-0.5 font-medium">{flujo.pasos.length} pasos · +{PUNTOS_FLUJO} pts</p>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setAbierto(v => !v)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-all">
            {abierto ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button onClick={onEditar} className="p-2 hover:bg-orange-50 rounded-lg text-gray-400 hover:text-pibox-orange transition-all">
            <Pencil size={15} />
          </button>
          <button onClick={onEliminar} className="p-2 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-400 transition-all">
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      {abierto && (
        <div className="px-5 pb-4 border-t border-gray-50 pt-3 space-y-1.5">
          {flujo.pasos.map((paso, i) => (
            <div key={paso.id} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-5 h-5 rounded-full bg-pibox-purple/10 text-pibox-purple text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
              {paso.texto}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Página principal ──────────────────────────────────────────────────────────
export default function Procesos() {
  const { isAdmin, usuario, sumarPuntos, flujos, agregarFlujo, editarFlujo, eliminarFlujo } = useApp()
  const [modal, setModal] = useState(null) // null | 'nuevo' | flujo
  const [toast, setToast] = useState('')
  const [progresoKAM, setProgresoKAM] = useState(() => {
    const key = `pibox-procesos-progreso-${usuario?.email}`
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : {}
  })

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3500) }

  const guardarProgreso = (flujoId, datos) => {
    const nuevo = { ...progresoKAM, [flujoId]: datos }
    setProgresoKAM(nuevo)
    localStorage.setItem(`pibox-procesos-progreso-${usuario?.email}`, JSON.stringify(nuevo))
  }

  const handleGuardar = (datos) => {
    if (modal === 'nuevo') {
      agregarFlujo(datos)
      showToast('✅ Flujo creado')
    } else {
      editarFlujo(modal.id, datos)
      showToast('✅ Flujo actualizado')
    }
    setModal(null)
  }

  const handleEliminar = (id) => {
    if (confirm('¿Eliminar este flujo?')) {
      eliminarFlujo(id)
      showToast('🗑️ Flujo eliminado')
    }
  }

  const handlePuntosGanados = (pts) => {
    sumarPuntos(pts)
    showToast(`🏆 ¡+${pts} puntos ganados! Sigue practicando los demás flujos`)
  }

  const completados = Object.values(progresoKAM).filter(p => p.puntosGanados).length

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-gray-800 text-white px-5 py-3 rounded-xl shadow-lg font-semibold text-sm slide-up">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🔄 Procesos Comerciales</h1>
          <p className="text-gray-500 text-sm mt-1">Flujos paso a paso del proceso comercial Pibox</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setModal('nuevo')}
            className="flex items-center gap-2 bg-pibox-orange text-white font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all shadow-sm flex-shrink-0"
          >
            <Plus size={15} /> Nuevo flujo
          </button>
        )}
      </div>

      {/* Stats KAM */}
      {!isAdmin && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-pibox-purple">{flujos.length}</p>
            <p className="text-xs text-gray-500 mt-0.5">Flujos disponibles</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-pibox-orange">{completados}</p>
            <p className="text-xs text-gray-500 mt-0.5">Completados</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{completados * PUNTOS_FLUJO}</p>
            <p className="text-xs text-gray-500 mt-0.5">Puntos ganados</p>
          </div>
        </div>
      )}

      {flujos.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <GitBranch size={52} className="mx-auto mb-4 opacity-20" />
          <p className="font-semibold text-gray-500">No hay flujos creados aún</p>
          {isAdmin && <p className="text-sm mt-1">Crea el primer flujo con el botón "Nuevo flujo"</p>}
        </div>
      ) : isAdmin ? (
        <div className="space-y-3">
          {flujos.map(flujo => (
            <FlujoAdmin
              key={flujo.id}
              flujo={flujo}
              onEditar={() => setModal(flujo)}
              onEliminar={() => handleEliminar(flujo.id)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {!isAdmin && (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-4">
              <p className="text-sm font-semibold text-blue-800 mb-0.5">💡 ¿Cómo funciona?</p>
              <p className="text-xs text-blue-600">Abre cada flujo, marca los pasos que ya conoces y comparte 3 situaciones reales con clientes donde aplicaste el proceso. Gana <strong>{PUNTOS_FLUJO} puntos</strong> por cada flujo completado.</p>
            </div>
          )}
          {flujos.map(flujo => (
            <FlujoKAM
              key={flujo.id}
              flujo={flujo}
              progreso={progresoKAM[flujo.id]}
              onActualizar={guardarProgreso}
              onPuntosGanados={handlePuntosGanados}
            />
          ))}
        </div>
      )}

      {modal && (
        <ModalFlujo
          flujo={modal === 'nuevo' ? null : modal}
          onClose={() => setModal(null)}
          onGuardar={handleGuardar}
        />
      )}
    </div>
  )
}
