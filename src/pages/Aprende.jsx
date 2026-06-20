import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { ChevronRight, CheckCircle, Lock, Star, BookOpen, X, Cpu, Plus, Trash2, Pencil, Upload, Image, FileText, Eye, Award, Save, Calendar } from 'lucide-react'
import { guardarArchivo, obtenerArchivo, eliminarArchivo } from '../utils/fileStorage'

const PUNTOS_ACTUALIZACION = 30

// ── Admin: modal crear/editar actualización ──────────────────────────────────
function ModalActualizacion({ item, onClose, onGuardar }) {
  const esEdicion = !!item
  const [titulo, setTitulo] = useState(item?.titulo || '')
  const [contexto, setContexto] = useState(item?.contexto || '')
  const [fecha, setFecha] = useState(item?.fecha || new Date().toISOString().split('T')[0])
  const [imagen, setImagen] = useState(null)
  const [documento, setDocumento] = useState(null)
  const [imagenPreview, setImagenPreview] = useState(item?.tieneImagen ? '(imagen guardada)' : null)
  const [docNombre, setDocNombre] = useState(item?.docNombre || null)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  const handleImagen = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImagen(file)
    setImagenPreview(URL.createObjectURL(file))
  }

  const handleDocumento = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setDocumento(file)
    setDocNombre(file.name)
  }

  const guardar = async () => {
    if (!titulo.trim()) { setError('El título es obligatorio'); return }
    if (!contexto.trim()) { setError('Agrega el contexto del cambio'); return }
    setGuardando(true)
    const id = item?.id || Date.now()

    if (imagen) {
      const reader = new FileReader()
      await new Promise(res => { reader.onload = async e => { await guardarArchivo(`img-${id}`, e.target.result, imagen.name); res() }; reader.readAsDataURL(imagen) })
    }
    if (documento) {
      const reader = new FileReader()
      await new Promise(res => { reader.onload = async e => { await guardarArchivo(`doc-${id}`, e.target.result, documento.name); res() }; reader.readAsDataURL(documento) })
    }

    onGuardar({ id, titulo: titulo.trim(), contexto: contexto.trim(), fecha, tieneImagen: !!(item?.tieneImagen || imagen), docNombre: docNombre || item?.docNombre || null })
    setGuardando(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-pibox-purple/10 rounded-xl flex items-center justify-center">
              <Cpu size={16} className="text-pibox-purple" />
            </div>
            <h2 className="font-bold text-gray-800">{esEdicion ? 'Editar actualización' : 'Nueva actualización tecnológica'}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>

        <div className="p-5 space-y-4 max-h-[72vh] overflow-auto">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Título *</label>
              <input value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Ej: Nueva función de trazabilidad en tiempo real"
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Fecha del cambio</label>
              <input type="date" value={fecha} onChange={e => setFecha(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Contexto del cambio *</label>
              <textarea value={contexto} onChange={e => setContexto(e.target.value)} rows={5}
                placeholder="Describe qué cambió, por qué, cómo impacta a los clientes y qué debe saber el KAM para comunicarlo..."
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange resize-none" />
            </div>

            {/* Imagen */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Imagen de referencia</label>
              <label className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-3 cursor-pointer transition-all h-28
                ${imagenPreview && imagenPreview !== '(imagen guardada)' ? 'border-pibox-purple/40 p-0 overflow-hidden' : 'border-gray-200 hover:border-pibox-orange bg-gray-50'}`}>
                {imagenPreview && imagenPreview !== '(imagen guardada)' ? (
                  <img src={imagenPreview} alt="preview" className="w-full h-full object-cover rounded-xl" />
                ) : imagenPreview === '(imagen guardada)' ? (
                  <><Image size={20} className="text-pibox-purple" /><span className="text-xs text-pibox-purple font-medium">Imagen guardada</span><span className="text-xs text-gray-400">Clic para cambiar</span></>
                ) : (
                  <><Image size={20} className="text-gray-300" /><span className="text-xs text-gray-400 text-center">Clic para subir imagen</span></>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleImagen} />
              </label>
            </div>

            {/* Documento */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Documento adjunto</label>
              <label className={`flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-3 cursor-pointer transition-all h-28
                ${docNombre ? 'border-green-300 bg-green-50' : 'border-gray-200 hover:border-pibox-orange bg-gray-50'}`}>
                <FileText size={20} className={docNombre ? 'text-green-500' : 'text-gray-300'} />
                <span className={`text-xs text-center font-medium truncate w-full px-1 ${docNombre ? 'text-green-700' : 'text-gray-400'}`}>
                  {docNombre || 'Clic para subir archivo'}
                </span>
                {docNombre && <span className="text-xs text-green-400">Clic para cambiar</span>}
                <input type="file" className="hidden" accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx" onChange={handleDocumento} />
              </label>
            </div>
          </div>

          {error && <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">{error}</p>}
        </div>

        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">Cancelar</button>
          <button onClick={guardar} disabled={guardando}
            className="flex-1 bg-pibox-orange text-white font-bold py-2.5 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all flex items-center justify-center gap-2 disabled:opacity-60">
            {guardando
              ? <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> Guardando...</>
              : <><Save size={14} /> {esEdicion ? 'Guardar cambios' : 'Publicar actualización'}</>
            }
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Modal detalle de actualización (KAM / Admin) ──────────────────────────────
function ModalDetalle({ item, onClose, onPuntosGanados, yaVisto }) {
  const [imagen, setImagen] = useState(null)
  const [docData, setDocData] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    Promise.all([
      item.tieneImagen ? obtenerArchivo(`img-${item.id}`) : Promise.resolve(null),
      item.docNombre ? obtenerArchivo(`doc-${item.id}`) : Promise.resolve(null),
    ]).then(([img, doc]) => {
      setImagen(img)
      setDocData(doc)
      setCargando(false)
      if (!yaVisto && onPuntosGanados) onPuntosGanados()
    }).catch(() => setCargando(false))
  }, [item.id])

  const descargar = () => {
    if (!docData) return
    const a = document.createElement('a')
    a.href = docData.dataUrl
    a.download = docData.fileName || item.docNombre
    a.click()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-pibox-purple/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cpu size={16} className="text-pibox-purple" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-base leading-tight">{item.titulo}</h2>
              <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1"><Calendar size={11} /> {item.fecha}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {!yaVisto && (
              <span className="text-xs bg-pibox-orange/10 text-pibox-orange font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Award size={12} /> +{PUNTOS_ACTUALIZACION} pts
              </span>
            )}
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {cargando ? (
            <div className="flex items-center justify-center py-8">
              <svg className="animate-spin h-8 w-8 text-pibox-purple" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
            </div>
          ) : (
            <>
              {imagen && (
                <div className="rounded-xl overflow-hidden border border-gray-100">
                  <img src={imagen.dataUrl} alt="referencia" className="w-full object-cover max-h-64" />
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Contexto del cambio</p>
                <div className="bg-gray-50 rounded-xl p-4">
                  {item.contexto.split('\n').map((line, i) => (
                    line.trim() ? <p key={i} className="text-sm text-gray-700 mb-2 leading-relaxed">{line}</p> : <div key={i} className="h-1" />
                  ))}
                </div>
              </div>

              {docData && (
                <button onClick={descargar}
                  className="w-full flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 hover:bg-blue-100 transition-all text-left">
                  <FileText size={20} className="text-blue-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-blue-700 truncate">{item.docNombre}</p>
                    <p className="text-xs text-blue-400">Clic para descargar documento</p>
                  </div>
                  <Upload size={15} className="text-blue-400 flex-shrink-0 rotate-180" />
                </button>
              )}

              {!yaVisto && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <p className="text-green-700 font-bold text-sm">🎉 ¡+{PUNTOS_ACTUALIZACION} puntos ganados!</p>
                  <p className="text-green-600 text-xs mt-0.5">Por consultar esta actualización tecnológica</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Tab actualizaciones tecnológicas ─────────────────────────────────────────
function TabActualizaciones({ isAdmin, usuario, sumarPuntos }) {
  const { actualizaciones, agregarActualizacion, editarActualizacion, eliminarActualizacion } = useApp()
  const [modal, setModal] = useState(null)
  const [detalle, setDetalle] = useState(null)
  const [toast, setToast] = useState('')
  const [vistos, setVistos] = useState(() => {
    const key = `pibox-act-vistos-${usuario?.email}`
    const s = localStorage.getItem(key)
    return s ? JSON.parse(s) : []
  })

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const marcarVisto = (id) => {
    if (vistos.includes(id)) return
    const nuevos = [...vistos, id]
    setVistos(nuevos)
    localStorage.setItem(`pibox-act-vistos-${usuario?.email}`, JSON.stringify(nuevos))
    sumarPuntos(PUNTOS_ACTUALIZACION)
    showToast(`🎉 +${PUNTOS_ACTUALIZACION} pts por consultar esta actualización`)
  }

  const handleGuardar = (datos) => {
    if (modal === 'nuevo') {
      agregarActualizacion(datos)
      showToast('✅ Actualización publicada')
    } else {
      editarActualizacion(modal.id, datos)
      showToast('✅ Actualización editada')
    }
    setModal(null)
  }

  const handleEliminar = (id) => {
    if (confirm('¿Eliminar esta actualización?')) {
      eliminarActualizacion(id)
      showToast('🗑️ Actualización eliminada')
    }
  }

  return (
    <div>
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-gray-800 text-white px-5 py-3 rounded-xl shadow-lg font-semibold text-sm slide-up">{toast}</div>
      )}

      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-gray-500">{actualizaciones.length} actualizaciones disponibles · <span className="text-pibox-orange font-semibold">+{PUNTOS_ACTUALIZACION} pts</span> por consulta</p>
        {isAdmin && (
          <button onClick={() => setModal('nuevo')}
            className="flex items-center gap-2 bg-pibox-orange text-white font-bold px-4 py-2 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all">
            <Plus size={14} /> Nueva actualización
          </button>
        )}
      </div>

      {actualizaciones.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Cpu size={52} className="mx-auto mb-4 opacity-20" />
          <p className="font-semibold text-gray-500">No hay actualizaciones publicadas aún</p>
          {isAdmin && <p className="text-sm mt-1">Publica la primera con el botón "Nueva actualización"</p>}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {actualizaciones.map(act => {
            const visto = vistos.includes(act.id)
            return (
              <div key={act.id} className={`bg-white rounded-2xl border-2 shadow-sm transition-all hover:shadow-md
                ${visto ? 'border-green-200' : 'border-gray-100 hover:border-pibox-purple/30'}`}>
                {/* Imagen preview si existe */}
                {act.tieneImagen && <ImagenPreview id={act.id} />}

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-pibox-purple/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Cpu size={14} className="text-pibox-purple" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-gray-800 text-sm leading-tight">{act.titulo}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><Calendar size={10} /> {act.fecha}</p>
                      </div>
                    </div>
                    {visto
                      ? <span className="text-xs bg-green-100 text-green-600 font-semibold px-2 py-0.5 rounded-full flex-shrink-0">✓ Visto</span>
                      : <span className="text-xs bg-pibox-orange/10 text-pibox-orange font-bold px-2 py-0.5 rounded-full flex-shrink-0">+{PUNTOS_ACTUALIZACION} pts</span>
                    }
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mt-2">{act.contexto}</p>

                  <div className="flex items-center gap-2 mt-4">
                    <button onClick={() => setDetalle(act)}
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-pibox-purple/10 text-pibox-purple hover:bg-pibox-purple/20 transition-all">
                      <Eye size={12} /> {visto ? 'Ver de nuevo' : 'Ver actualización'}
                    </button>
                    {act.docNombre && (
                      <span className="text-xs text-gray-400 flex items-center gap-1"><FileText size={11} /> {act.docNombre}</span>
                    )}
                    {isAdmin && (
                      <div className="ml-auto flex gap-1">
                        <button onClick={() => setModal(act)} className="p-1.5 hover:bg-orange-50 rounded-lg text-gray-300 hover:text-pibox-orange transition-all"><Pencil size={13} /></button>
                        <button onClick={() => handleEliminar(act.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-300 hover:text-red-400 transition-all"><Trash2 size={13} /></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {modal && <ModalActualizacion item={modal === 'nuevo' ? null : modal} onClose={() => setModal(null)} onGuardar={handleGuardar} />}
      {detalle && (
        <ModalDetalle
          item={detalle}
          onClose={() => setDetalle(null)}
          yaVisto={vistos.includes(detalle.id)}
          onPuntosGanados={() => marcarVisto(detalle.id)}
        />
      )}
    </div>
  )
}

function ImagenPreview({ id }) {
  const [src, setSrc] = useState(null)
  useEffect(() => {
    obtenerArchivo(`img-${id}`).then(r => { if (r) setSrc(r.dataUrl) }).catch(() => {})
  }, [id])
  if (!src) return null
  return <div className="rounded-t-2xl overflow-hidden h-36 bg-gray-100"><img src={src} alt="" className="w-full h-full object-cover" /></div>
}

function ModuloModal({ modulo, onClose, onCompletar, completado }) {
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{modulo.emoji}</div>
              <div>
                <h2 className="font-bold text-gray-800 text-xl">{modulo.titulo}</h2>
                <p className="text-sm text-gray-500">{modulo.puntos} puntos</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
          </div>
        </div>
        <div className="p-6">
          <div className="prose prose-sm max-w-none">
            {modulo.detalle.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={i} className="font-bold text-gray-800 mt-4 mb-2">{line.replace(/\*\*/g, '')}</p>
              }
              if (line.startsWith('• ')) {
                return <p key={i} className="text-gray-700 text-sm ml-4 mb-1">• {line.slice(2)}</p>
              }
              if (line.trim() === '') return <div key={i} className="h-2" />
              return <p key={i} className="text-gray-700 text-sm mb-1">{line}</p>
            })}
          </div>
          {!completado ? (
            !confirming ? (
              <button
                onClick={() => setConfirming(true)}
                className="mt-6 w-full bg-pibox-orange text-white font-bold py-3 rounded-xl hover:bg-pibox-orange-dark transition-all"
              >
                ✅ Marcar como completado (+{modulo.puntos} pts)
              </button>
            ) : (
              <div className="mt-6 bg-orange-50 border border-pibox-orange/30 rounded-xl p-4 text-center">
                <p className="text-sm text-gray-700 mb-3">¿Confirmas que completaste este módulo?</p>
                <div className="flex gap-3">
                  <button onClick={() => setConfirming(false)} className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm">Cancelar</button>
                  <button onClick={onCompletar} className="flex-1 bg-pibox-orange text-white font-bold py-2 rounded-lg text-sm">¡Sí, completé!</button>
                </div>
              </div>
            )
          ) : (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
              <p className="text-green-700 font-semibold">¡Módulo completado!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function GuionModal({ guion, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-pibox-orange bg-orange-50 px-2 py-1 rounded-full">{guion.categoria}</span>
              <h2 className="font-bold text-gray-800 text-xl mt-2">{guion.titulo}</h2>
              <p className="text-sm text-gray-500">⏱ {guion.duracion}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
          </div>
        </div>
        <div className="p-6">
          {guion.contenido.split('\n').map((line, i) => {
            if (line.startsWith('**') && line.endsWith('**')) {
              return <p key={i} className="font-bold text-gray-800 mt-4 mb-2">{line.replace(/\*\*/g, '')}</p>
            }
            if (/^\d+\./.test(line)) {
              return <p key={i} className="text-gray-700 text-sm ml-4 mb-2">{line}</p>
            }
            if (line.startsWith('• ') || line.startsWith('- ')) {
              return <p key={i} className="text-gray-700 text-sm ml-4 mb-1">{line}</p>
            }
            if (line.startsWith('✅') || line.startsWith('⏳') || line.startsWith('❌') || line.startsWith('🔄') || line.startsWith('🔍') || line.startsWith('🚗') || line.startsWith('📸') || line.startsWith('🔑') || line.startsWith('📦')) {
              return <p key={i} className="text-gray-700 text-sm mb-1">{line}</p>
            }
            if (line.trim() === '') return <div key={i} className="h-2" />
            return <p key={i} className="text-gray-700 text-sm mb-1">{line}</p>
          })}
          <div className="mt-6 bg-purple-50 border border-purple-100 rounded-xl p-4">
            <p className="text-xs text-pibox-purple font-semibold">📖 Este guión es parte del material oficial de capacitación Pibox 2026</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Aprende() {
  const { progreso, completarModulo, isAdmin, usuario, sumarPuntos, modulos: MODULES, guiones: GUIONES } = useApp()
  const [tab, setTab] = useState('producto')
  const [moduloActivo, setModuloActivo] = useState(null)
  const [guionActivo, setGuionActivo] = useState(null)
  const [toast, setToast] = useState(null)

  const handleCompletar = (m) => {
    const pts = completarModulo(m.id, m.puntos)
    setModuloActivo(null)
    setToast(`🎉 +${m.puntos} puntos ganados! Total: ${pts}`)
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-pibox-orange text-white px-5 py-3 rounded-xl shadow-lg font-semibold slide-up">
          {toast}
        </div>
      )}

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📚 Capacitaciones</h1>
        <p className="text-gray-500 text-sm mt-1">Aprende sobre el portafolio Pibox y los procesos de la plataforma</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6 flex-wrap gap-1">
        {[
          { id: 'producto', label: 'Producto', count: MODULES.length },
          { id: 'plataforma', label: 'Plataforma & Procesos', count: GUIONES.length },
          { id: 'tech', label: '⚡ Actualizaciones Tech', count: null },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all
              ${tab === t.id ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t.label} {t.count !== null && <span className="ml-1 text-xs opacity-60">({t.count})</span>}
          </button>
        ))}
      </div>

      {tab === 'producto' && (
        <div className="grid md:grid-cols-2 gap-4">
          {MODULES.map(m => {
            const done = !!progreso[m.id]
            return (
              <button
                key={m.id}
                onClick={() => setModuloActivo(m)}
                className={`bg-white rounded-2xl p-5 text-left border-2 transition-all hover:shadow-md hover:-translate-y-0.5
                  ${done ? 'border-green-200' : 'border-gray-100 hover:border-pibox-orange/30'}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-3xl">{m.emoji}</div>
                  <div className="flex items-center gap-2">
                    {done ? (
                      <CheckCircle size={20} className="text-green-500" />
                    ) : (
                      <span className="text-xs bg-orange-50 text-pibox-orange font-semibold px-2 py-0.5 rounded-full">
                        +{m.puntos} pts
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{m.titulo}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{m.descripcion}</p>
                <div className="flex items-center gap-1 mt-3 text-pibox-orange text-xs font-semibold">
                  {done ? <span className="text-green-600">✓ Completado</span> : <><BookOpen size={12} /> Aprender más <ChevronRight size={12} /></>}
                </div>
              </button>
            )
          })}
        </div>
      )}

      {tab === 'plataforma' && (
        <div className="grid md:grid-cols-2 gap-4">
          {GUIONES.map(g => (
            <button
              key={g.id}
              onClick={() => setGuionActivo(g)}
              className="bg-white rounded-2xl p-5 text-left border-2 border-gray-100 hover:border-pibox-purple/30 transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-pibox-purple bg-purple-50 px-2 py-0.5 rounded-full">{g.categoria}</span>
                <span className="text-xs text-gray-400">⏱ {g.duracion}</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{g.titulo}</h3>
              <p className="text-xs text-gray-500 truncate">{g.contenido.split('\n')[0]}</p>
              <div className="flex items-center gap-1 mt-3 text-pibox-purple text-xs font-semibold">
                <BookOpen size={12} /> Ver guión <ChevronRight size={12} />
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === 'tech' && <TabActualizaciones isAdmin={isAdmin} usuario={usuario} sumarPuntos={sumarPuntos} />}

      {moduloActivo && (
        <ModuloModal
          modulo={moduloActivo}
          completado={!!progreso[moduloActivo.id]}
          onClose={() => setModuloActivo(null)}
          onCompletar={() => handleCompletar(moduloActivo)}
        />
      )}
      {guionActivo && (
        <GuionModal guion={guionActivo} onClose={() => setGuionActivo(null)} />
      )}
    </div>
  )
}
