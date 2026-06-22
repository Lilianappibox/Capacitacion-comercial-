import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Trash2, Users, BookOpen, FileText, Settings, Upload, CheckCircle, Edit2, X, Clock, ThumbsUp, ThumbsDown, CalendarRange, RotateCcw } from 'lucide-react'
import { guardarArchivo } from '../utils/fileStorage'

const FORM_INICIAL = { nombre: '', tipo: 'PDF', categoria: 'Servicios', descripcion: '', fecha: new Date().toISOString().split('T')[0] }

export default function Admin() {
  const {
    ranking, setRanking, biblioteca, agregarDocumento, eliminarDocumento,
    modulos, setModulos,
    guiones, setGuiones,
    trivia, setTrivia,
    capsulas, setCapsulas,
    herramientas, agregarHerramienta, editarHerramienta, eliminarHerramienta,
    propuestas, aprobarPropuesta, rechazarPropuesta, eliminarPropuesta, PUNTOS_CAPSULA_BONUS,
    periodo, configurarPeriodo, resetearPeriodo,
  } = useApp()

  const crudItem = (setter) => ({
    agregar: (item) => setter(prev => [...prev, { ...item, id: Date.now() }]),
    editar: (id, datos) => setter(prev => prev.map(i => i.id === id ? { ...i, ...datos } : i)),
    eliminar: (id) => setter(prev => prev.filter(i => i.id !== id)),
  })
  const mods = crudItem(setModulos)
  const guions = crudItem(setGuiones)
  const trivias = crudItem(setTrivia)
  const caps = crudItem(setCapsulas)
  const [tab, setTab] = useState('resumen')
  const [formDoc, setFormDoc] = useState(FORM_INICIAL)
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(null)
  const [cargandoArchivo, setCargandoArchivo] = useState(false)
  const [formKAM, setFormKAM] = useState({ nombre: '', puntos: 0 })
  const [toast, setToast] = useState('')
  const [rankingPendiente, setRankingPendiente] = useState(null)
  const hoy = new Date().toISOString().split('T')[0]
  const [formPeriodo, setFormPeriodo] = useState({ nombre: '', inicio: hoy, fin: '' })
  const [confirmResetPeriodo, setConfirmResetPeriodo] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const agregarKAM = () => {
    if (!formKAM.nombre.trim()) return
    const nuevo = { nombre: formKAM.nombre.trim(), puntos: Number(formKAM.puntos), nivel: 'Básica', completados: 0 }
    const nuevo_ranking = [...ranking, nuevo].sort((a, b) => b.puntos - a.puntos)
    setRanking(nuevo_ranking)
    setRankingPendiente(null)
    setFormKAM({ nombre: '', puntos: 0 })
    showToast('KAM agregado al ranking')
  }

  const eliminarKAM = (nombre) => {
    setRankingPendiente(ranking.filter(r => r.nombre !== nombre))
  }

  const guardarCambiosRanking = () => {
    if (!rankingPendiente) return
    setRanking(rankingPendiente)
    setRankingPendiente(null)
    showToast('Cambios guardados')
  }

  const cancelarCambiosRanking = () => {
    setRankingPendiente(null)
  }

  const resetearPuntos = () => {
    const reseteado = ranking.map(r => ({ ...r, puntos: 0, completados: 0 }))
    setRanking(reseteado)
    setRankingPendiente(null)
    setConfirmReset(false)
    showToast('Puntos reseteados a 0')
  }

  const handleArchivoChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const tipo = file.name.endsWith('.pdf') ? 'PDF'
      : file.name.match(/\.(ppt|pptx)$/i) ? 'Presentación'
      : file.name.match(/\.(xls|xlsx)$/i) ? 'Excel'
      : file.name.match(/\.(doc|docx)$/i) ? 'Word'
      : 'PDF'
    setArchivoSeleccionado({ file, fileName: file.name, tipo, size: (file.size / 1024 / 1024).toFixed(2) })
    setFormDoc(prev => ({ ...prev, tipo }))
  }

  const handleAgregarDoc = async () => {
    if (!formDoc.nombre.trim()) { showToast('❌ Ingresa el nombre del documento'); return }
    setCargandoArchivo(true)
    const docId = Date.now()
    if (archivoSeleccionado) {
      const reader = new FileReader()
      reader.onload = async (ev) => {
        await guardarArchivo(docId, ev.target.result, archivoSeleccionado.fileName)
        agregarDocumento({ ...formDoc, id: docId, hasFile: true, fileName: archivoSeleccionado.fileName })
        setFormDoc(FORM_INICIAL)
        setArchivoSeleccionado(null)
        setCargandoArchivo(false)
        showToast('✅ Documento agregado con archivo')
      }
      reader.readAsDataURL(archivoSeleccionado.file)
    } else {
      agregarDocumento({ ...formDoc, id: docId, hasFile: false })
      setFormDoc(FORM_INICIAL)
      setCargandoArchivo(false)
      showToast('✅ Documento agregado (sin archivo)')
    }
  }

  const stats = [
    { label: 'KAMs en ranking', valor: ranking.length, icon: Users, color: 'text-pibox-purple', bg: 'bg-purple-50' },
    { label: 'Módulos de producto', valor: modulos.length, icon: BookOpen, color: 'text-pibox-orange', bg: 'bg-orange-50' },
    { label: 'Recursos en biblioteca', valor: biblioteca.length, icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Preguntas trivia', valor: trivia.length, icon: Settings, color: 'text-green-500', bg: 'bg-green-50' },
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg font-semibold slide-up">
          ✅ {toast}
        </div>
      )}

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
          <Settings size={20} className="text-gray-800" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
          <p className="text-sm text-gray-500">Gestiona la academia comercial Pibox</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6 flex-wrap gap-1">
        {[
          { id: 'resumen', label: '📊 Resumen' },
          { id: 'biblioteca', label: '📚 Biblioteca' },
          { id: 'ranking', label: '🏆 Ranking' },
          { id: 'modulos', label: '📖 Módulos' },
          { id: 'guiones', label: '🎙️ Guiones' },
          { id: 'trivia', label: '🎯 Trivia' },
          { id: 'capsulas', label: '⚡ Cápsulas' },
          { id: 'herramientas', label: '🛠️ Herramientas' },
          {
            id: 'propuestas',
            label: `💡 Propuestas${propuestas.filter(p => p.estado === 'pendiente').length > 0 ? ` (${propuestas.filter(p => p.estado === 'pendiente').length})` : ''}`,
          },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all
              ${tab === t.id ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'resumen' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map(({ label, valor, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={20} className={color} />
                </div>
                <p className={`text-2xl font-bold ${color}`}>{valor}</p>
                <p className="text-xs text-gray-500 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-4">
            <h2 className="font-bold text-gray-800 mb-4">📋 Módulos de capacitación disponibles</h2>
            <div className="space-y-2">
              {modulos.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  <span className="text-xl">{m.emoji}</span>
                  <span className="font-medium text-sm text-gray-700 flex-1">{m.titulo}</span>
                  <span className="text-xs text-pibox-orange font-semibold">+{m.puntos} pts</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
            <h3 className="font-bold text-gray-800 mb-2">✏️ Edición de contenido</h3>
            <p className="text-sm text-gray-600">Usa las pestañas <strong>Módulos, Guiones, Trivia, Cápsulas y Herramientas</strong> para agregar, editar o eliminar contenido directamente desde aquí.</p>
          </div>
        </div>
      )}

      {tab === 'biblioteca' && (
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
            <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Upload size={18} className="text-pibox-orange" />
              Agregar nuevo documento
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Nombre del documento</label>
                <input
                  type="text"
                  value={formDoc.nombre}
                  onChange={e => setFormDoc({ ...formDoc, nombre: e.target.value })}
                  placeholder="Ej: Manual de ventas 2026"
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Tipo</label>
                <select
                  value={formDoc.tipo}
                  onChange={e => setFormDoc({ ...formDoc, tipo: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                >
                  {['PDF', 'Presentación', 'Excel', 'Word', 'Video'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Categoría</label>
                <select
                  value={formDoc.categoria}
                  onChange={e => setFormDoc({ ...formDoc, categoria: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                >
                  {['Inducción', 'Servicios', 'Propuestas', 'Estrategia', 'Tarifas', 'Procesos', 'Recursos'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Fecha</label>
                <input
                  type="date"
                  value={formDoc.fecha}
                  onChange={e => setFormDoc({ ...formDoc, fecha: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Descripción</label>
                <input
                  type="text"
                  value={formDoc.descripcion}
                  onChange={e => setFormDoc({ ...formDoc, descripcion: e.target.value })}
                  placeholder="Breve descripción del contenido"
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Archivo (PDF, Word, Excel, PowerPoint)</label>
                <label className={`flex items-center gap-3 w-full border-2 border-dashed rounded-xl px-4 py-4 cursor-pointer transition-all
                  ${archivoSeleccionado ? 'border-green-400 bg-green-50' : 'border-gray-300 hover:border-pibox-orange bg-gray-50'}`}>
                  {archivoSeleccionado
                    ? <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                    : <Upload size={20} className="text-gray-400 flex-shrink-0" />
                  }
                  <div className="flex-1 min-w-0">
                    {archivoSeleccionado ? (
                      <>
                        <p className="text-sm font-semibold text-green-700 truncate">{archivoSeleccionado.fileName}</p>
                        <p className="text-xs text-green-500">{archivoSeleccionado.size} MB · {archivoSeleccionado.tipo}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm text-gray-600">Haz clic para seleccionar un archivo</p>
                        <p className="text-xs text-gray-400">PDF, PPT, PPTX, XLS, XLSX, DOC, DOCX</p>
                      </>
                    )}
                  </div>
                  {archivoSeleccionado && (
                    <button type="button" onClick={e => { e.preventDefault(); e.stopPropagation(); setArchivoSeleccionado(null) }}
                      className="text-xs text-red-400 hover:text-red-600 flex-shrink-0 px-2 py-1 rounded hover:bg-red-50">
                      Quitar
                    </button>
                  )}
                  <input type="file" className="hidden" accept=".pdf,.ppt,.pptx,.xls,.xlsx,.doc,.docx" onChange={handleArchivoChange} />
                </label>
              </div>
            </div>
            <button
              onClick={handleAgregarDoc}
              disabled={cargandoArchivo}
              className="mt-4 bg-pibox-orange text-white font-bold px-6 py-2.5 rounded-xl hover:bg-pibox-orange-dark transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {cargandoArchivo ? (
                <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> Procesando...</>
              ) : (
                <><Plus size={16} /> Agregar a biblioteca</>
              )}
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">Documentos en la biblioteca ({biblioteca.length})</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {biblioteca.map(doc => (
                <div key={doc.id} className="flex items-center gap-4 px-5 py-3">
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">{doc.nombre}</p>
                    <p className="text-xs text-gray-400">{doc.tipo} · {doc.categoria} · {doc.fecha}</p>
                  </div>
                  <button onClick={() => eliminarDocumento(doc.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={16} className="text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'ranking' && (
        <div className="space-y-4">

          {/* ── Período de acumulación ─────────────────────────────── */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <CalendarRange size={18} className="text-pibox-purple" />
              <h2 className="font-bold text-gray-800">Período de acumulación</h2>
            </div>

            {/* Estado del período activo */}
            {periodo?.activo && periodo.inicio && periodo.fin ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="font-bold text-green-700 text-sm">
                      {periodo.nombre || 'Período activo'}
                    </p>
                    <p className="text-xs text-green-600 mt-0.5">
                      {periodo.inicio} → {periodo.fin}
                      {new Date().toISOString().split('T')[0] > periodo.fin
                        ? ' · ⚠️ Período vencido'
                        : ` · ${Math.max(0, Math.ceil((new Date(periodo.fin) - new Date()) / 86400000))} días restantes`}
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">● Activo</span>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 text-sm text-gray-500 text-center">
                Sin período activo — los puntos acumulados no se resetearán automáticamente.
              </div>
            )}

            {/* Formulario nuevo período */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Nombre del período</label>
                <input value={formPeriodo.nombre}
                  onChange={e => setFormPeriodo(p => ({ ...p, nombre: e.target.value }))}
                  placeholder="ej: Primer trimestre 2026"
                  className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-purple" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Fecha inicio</label>
                  <input type="date" value={formPeriodo.inicio}
                    onChange={e => setFormPeriodo(p => ({ ...p, inicio: e.target.value }))}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-purple" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">Fecha fin</label>
                  <input type="date" value={formPeriodo.fin}
                    onChange={e => setFormPeriodo(p => ({ ...p, fin: e.target.value }))}
                    min={formPeriodo.inicio}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-purple" />
                </div>
              </div>
              <button
                onClick={() => {
                  if (!formPeriodo.inicio || !formPeriodo.fin) return
                  configurarPeriodo(formPeriodo.inicio, formPeriodo.fin, formPeriodo.nombre)
                  showToast('Período guardado')
                }}
                disabled={!formPeriodo.inicio || !formPeriodo.fin}
                className="w-full bg-pibox-purple text-white font-bold py-2.5 rounded-xl hover:bg-pibox-purple-dark disabled:opacity-40 transition-all text-sm">
                Activar período
              </button>
            </div>
          </div>

          {/* ── Lista ranking ──────────────────────────────────────── */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-800">KAMs en el ranking</h2>
              {rankingPendiente && (
                <span className="text-xs text-orange-500 font-semibold bg-orange-50 px-2 py-1 rounded-lg">Cambios sin guardar</span>
              )}
            </div>
            <div className="divide-y divide-gray-50">
              {(rankingPendiente || ranking).map((r, i) => (
                <div key={r.email || r.nombre} className={`flex items-center gap-4 px-5 py-3 ${rankingPendiente ? 'opacity-60' : ''}`}>
                  <span className="w-6 text-center font-bold text-gray-500 text-sm">#{i + 1}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">{r.nombre}</p>
                    <p className="text-xs text-gray-400">{r.puntos} pts · {r.completados || 0} módulos</p>
                  </div>
                  <button onClick={() => eliminarKAM(r.nombre)} className="p-2 hover:bg-red-50 rounded-lg">
                    <Trash2 size={16} className="text-red-400" />
                  </button>
                </div>
              ))}
              {(rankingPendiente || ranking).length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-gray-400">Sin KAMs en el ranking aún.</p>
              )}
            </div>

            {rankingPendiente && (
              <div className="px-5 py-4 border-t border-orange-100 bg-orange-50 flex gap-3">
                <button onClick={guardarCambiosRanking}
                  className="flex-1 bg-pibox-purple text-white font-bold py-2.5 rounded-xl text-sm">
                  Guardar cambios
                </button>
                <button onClick={cancelarCambiosRanking}
                  className="px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600">
                  Cancelar
                </button>
              </div>
            )}
          </div>

          {/* ── Resetear manualmente ───────────────────────────────── */}
          {!confirmResetPeriodo ? (
            <button onClick={() => setConfirmResetPeriodo(true)}
              className="w-full flex items-center justify-center gap-2 border-2 border-red-200 text-red-500 font-bold py-3 rounded-2xl hover:bg-red-50 transition-all text-sm">
              <RotateCcw size={15} /> Cerrar período y resetear puntos a 0
            </button>
          ) : (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5">
              <p className="font-bold text-red-700 mb-1">¿Cerrar el período y resetear?</p>
              <p className="text-sm text-red-500 mb-4">
                Los puntos actuales se guardarán en el historial y luego todos quedarán en 0.
              </p>
              <div className="flex gap-3">
                <button onClick={() => { resetearPeriodo(); setConfirmResetPeriodo(false); showToast('Período cerrado') }}
                  className="flex-1 bg-red-500 text-white font-bold py-2.5 rounded-xl hover:bg-red-600 transition-all text-sm">
                  Sí, cerrar y resetear
                </button>
                <button onClick={() => setConfirmResetPeriodo(false)}
                  className="flex-1 border-2 border-gray-200 text-gray-600 font-bold py-2.5 rounded-xl text-sm">
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'modulos' && (
        <ContentEditor
          titulo="Módulos de Producto"
          items={modulos}
          campos={[
            { key: 'emoji', label: 'Emoji', placeholder: '🚀' },
            { key: 'titulo', label: 'Título', placeholder: 'Nombre del módulo' },
            { key: 'descripcion', label: 'Descripción', placeholder: 'Resumen breve', textarea: true },
            { key: 'detalle', label: 'Detalle completo', placeholder: 'Contenido detallado...', textarea: true },
            { key: 'puntos', label: 'Puntos', placeholder: '50', tipo: 'number' },
          ]}
          onAgregar={mods.agregar}
          onEditar={mods.editar}
          onEliminar={mods.eliminar}
          renderItem={m => <><span className="text-lg mr-2">{m.emoji}</span><span className="font-semibold">{m.titulo}</span><span className="ml-2 text-xs text-gray-400">{m.puntos} pts</span></>}
        />
      )}

      {tab === 'guiones' && (
        <ContentEditor
          titulo="Guiones de Venta"
          items={guiones}
          campos={[
            { key: 'titulo', label: 'Título', placeholder: 'Nombre del guión' },
            { key: 'contenido', label: 'Contenido', placeholder: 'Guión completo...', textarea: true },
          ]}
          onAgregar={guions.agregar}
          onEditar={guions.editar}
          onEliminar={guions.eliminar}
          renderItem={g => <span className="font-semibold">{g.titulo}</span>}
        />
      )}

      {tab === 'trivia' && (
        <ContentEditor
          titulo="Preguntas de Trivia"
          items={trivia}
          campos={[
            { key: 'pregunta', label: 'Pregunta', placeholder: '¿Cuál es...?', textarea: true },
            { key: 'respuestas', label: 'Respuestas (separadas por |)', placeholder: 'Opción A|Opción B|Opción C|Opción D' },
            { key: 'correcta', label: 'Índice correcta (0-3)', placeholder: '0', tipo: 'number' },
            { key: 'explicacion', label: 'Explicación', placeholder: 'Por qué es correcta...', textarea: true },
          ]}
          onAgregar={(item) => trivias.agregar({ ...item, respuestas: typeof item.respuestas === 'string' ? item.respuestas.split('|').map(r => r.trim()) : item.respuestas, correcta: Number(item.correcta) })}
          onEditar={(id, item) => trivias.editar(id, { ...item, respuestas: typeof item.respuestas === 'string' ? item.respuestas.split('|').map(r => r.trim()) : item.respuestas, correcta: Number(item.correcta) })}
          onEliminar={trivias.eliminar}
          renderItem={t => <span className="font-semibold text-sm">{t.pregunta?.substring(0, 80)}{t.pregunta?.length > 80 ? '...' : ''}</span>}
          formatValue={(key, val) => key === 'respuestas' && Array.isArray(val) ? val.join('|') : val}
        />
      )}

      {tab === 'capsulas' && (
        <ContentEditor
          titulo="Cápsulas de Conocimiento"
          items={capsulas}
          campos={[
            { key: 'titulo', label: 'Título', placeholder: 'Nombre de la cápsula' },
            { key: 'contenido', label: 'Contenido', placeholder: 'Texto de la cápsula...', textarea: true },
            { key: 'categoria', label: 'Categoría', placeholder: 'ej: Estrategia' },
          ]}
          onAgregar={caps.agregar}
          onEditar={caps.editar}
          onEliminar={caps.eliminar}
          renderItem={c => <><span className="font-semibold">{c.titulo}</span>{c.categoria && <span className="ml-2 text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">{c.categoria}</span>}</>}
        />
      )}

      {tab === 'herramientas' && (
        <div className="space-y-6">
          {['emails', 'pitches', 'objeciones'].map(tipo => (
            <HerramientaEditor
              key={tipo}
              tipo={tipo}
              items={herramientas[tipo] || []}
              onAgregar={(item) => agregarHerramienta(tipo, item)}
              onEditar={(id, item) => editarHerramienta(tipo, id, item)}
              onEliminar={(id) => eliminarHerramienta(tipo, id)}
            />
          ))}
        </div>
      )}

      {tab === 'propuestas' && (
        <PropuestasRevisor
          propuestas={propuestas}
          onAprobar={aprobarPropuesta}
          onRechazar={rechazarPropuesta}
          onEliminar={eliminarPropuesta}
          puntosBonus={PUNTOS_CAPSULA_BONUS}
        />
      )}
    </div>
  )
}

function PropuestasRevisor({ propuestas, onAprobar, onRechazar, onEliminar, puntosBonus }) {
  const [tab, setTab] = useState('pendiente')
  const [motivoId, setMotivoId] = useState(null)
  const [motivo, setMotivo] = useState('')

  const filtradas = propuestas.filter(p => p.estado === tab)
  const pendientes = propuestas.filter(p => p.estado === 'pendiente').length

  const handleRechazar = (id) => {
    onRechazar(id, motivo)
    setMotivoId(null)
    setMotivo('')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Propuestas de Cápsulas KAM</h2>
        {pendientes > 0 && (
          <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1.5 rounded-full border border-yellow-200">
            ⏳ {pendientes} pendiente{pendientes > 1 ? 's' : ''}
          </span>
        )}
      </div>

      <div className="flex bg-gray-100 rounded-xl p-1 mb-4 gap-1">
        {[
          { id: 'pendiente', label: `⏳ Pendientes (${propuestas.filter(p=>p.estado==='pendiente').length})` },
          { id: 'aprobada', label: `✅ Aprobadas` },
          { id: 'rechazada', label: `❌ Rechazadas` },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all
              ${tab === t.id ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {filtradas.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-400 text-sm">
          Sin propuestas en esta categoría.
        </div>
      ) : (
        <div className="space-y-4">
          {filtradas.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <div>
                    <p className="font-bold text-gray-800">{p.titulo}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Por <span className="font-semibold text-pibox-purple">{p.autorNombre}</span> · {p.fecha}
                      {p.categoria && <span className="ml-2 bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">{p.categoria}</span>}
                    </p>
                  </div>
                </div>
                <button onClick={() => onEliminar(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg flex-shrink-0">
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>

              <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-4 leading-relaxed mb-4">
                {p.contenido}
              </p>

              {p.estado === 'pendiente' && (
                <>
                  {motivoId === p.id ? (
                    <div className="space-y-2">
                      <input value={motivo} onChange={e => setMotivo(e.target.value)}
                        placeholder="Motivo del rechazo (opcional)..."
                        className="w-full border-2 border-red-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400" />
                      <div className="flex gap-2">
                        <button onClick={() => handleRechazar(p.id)}
                          className="flex-1 bg-red-500 text-white font-bold py-2 rounded-xl text-sm hover:bg-red-600 transition-all">
                          Confirmar rechazo
                        </button>
                        <button onClick={() => setMotivoId(null)}
                          className="px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <button onClick={() => onAprobar(p.id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-2.5 rounded-xl hover:bg-green-600 transition-all text-sm">
                        <ThumbsUp size={15} /> Aprobar · +{puntosBonus} pts al KAM
                      </button>
                      <button onClick={() => setMotivoId(p.id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-600 font-bold py-2.5 rounded-xl hover:bg-gray-200 transition-all text-sm">
                        <ThumbsDown size={15} /> Rechazar
                      </button>
                    </div>
                  )}
                </>
              )}

              {p.estado === 'aprobada' && (
                <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
                  <CheckCircle size={16} /> Aprobada · +{puntosBonus} pts acreditados a {p.autorNombre.split(' ')[0]}
                </div>
              )}

              {p.estado === 'rechazada' && p.motivo && (
                <p className="text-sm text-red-500">Motivo: {p.motivo}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ContentEditor({ titulo, items, campos, onAgregar, onEditar, onEliminar, renderItem, formatValue }) {
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({})
  const [mostrarForm, setMostrarForm] = useState(false)

  const abrirNuevo = () => {
    setEditando(null)
    setForm(campos.reduce((acc, c) => ({ ...acc, [c.key]: '' }), {}))
    setMostrarForm(true)
  }
  const abrirEditar = (item) => {
    setEditando(item.id)
    setForm(campos.reduce((acc, c) => ({ ...acc, [c.key]: formatValue ? formatValue(c.key, item[c.key]) : (item[c.key] ?? '') }), {}))
    setMostrarForm(true)
  }
  const guardar = () => {
    if (editando) { onEditar(editando, form) }
    else { onAgregar(form) }
    setMostrarForm(false)
    setForm({})
    setEditando(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">{titulo}</h2>
        <button onClick={abrirNuevo} className="flex items-center gap-2 bg-pibox-purple text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-pibox-purple-dark transition-all">
          <Plus size={16} /> Agregar
        </button>
      </div>

      {mostrarForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">{editando ? 'Editar' : 'Nuevo'} elemento</h3>
            <button onClick={() => setMostrarForm(false)}><X size={18} className="text-gray-400" /></button>
          </div>
          <div className="space-y-3">
            {campos.map(c => (
              <div key={c.key}>
                <label className="block text-xs font-semibold text-gray-500 mb-1">{c.label}</label>
                {c.textarea ? (
                  <textarea
                    value={form[c.key] || ''}
                    onChange={e => setForm(f => ({ ...f, [c.key]: e.target.value }))}
                    placeholder={c.placeholder}
                    rows={4}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange resize-none"
                  />
                ) : (
                  <input
                    type={c.tipo || 'text'}
                    value={form[c.key] || ''}
                    onChange={e => setForm(f => ({ ...f, [c.key]: e.target.value }))}
                    placeholder={c.placeholder}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={guardar} className="flex-1 bg-pibox-purple text-white font-bold py-2.5 rounded-xl hover:bg-pibox-purple-dark transition-all">
              {editando ? 'Guardar cambios' : 'Agregar'}
            </button>
            <button onClick={() => setMostrarForm(false)} className="px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {items.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">Sin elementos. Agrega el primero.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="flex-1 min-w-0 flex items-center gap-2 text-sm text-gray-700 truncate">
                  {renderItem(item)}
                </div>
                <button onClick={() => abrirEditar(item)} className="p-2 hover:bg-blue-50 rounded-lg flex-shrink-0">
                  <Edit2 size={15} className="text-blue-400" />
                </button>
                <button onClick={() => onEliminar(item.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0">
                  <Trash2 size={15} className="text-red-400" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const HERRAMIENTA_CAMPOS = {
  emails: [
    { key: 'asunto', label: 'Asunto' },
    { key: 'contexto', label: 'Contexto/Cuándo usar', textarea: true },
    { key: 'cuerpo', label: 'Cuerpo del email', textarea: true },
  ],
  pitches: [
    { key: 'titulo', label: 'Título' },
    { key: 'contexto', label: 'Contexto/Cuándo usar', textarea: true },
    { key: 'guion', label: 'Guión', textarea: true },
  ],
  objeciones: [
    { key: 'objecion', label: 'Objeción del cliente', textarea: true },
    { key: 'respuesta', label: 'Respuesta sugerida', textarea: true },
    { key: 'tip', label: 'Tip adicional', textarea: true },
  ],
}

const HERRAMIENTA_TITULO = { emails: 'Emails Comerciales', pitches: 'Pitches de Venta', objeciones: 'Manejo de Objeciones' }

function HerramientaEditor({ tipo, items, onAgregar, onEditar, onEliminar }) {
  const campos = HERRAMIENTA_CAMPOS[tipo]
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({})
  const [mostrarForm, setMostrarForm] = useState(false)

  const abrirNuevo = () => {
    setEditando(null)
    setForm(campos.reduce((acc, c) => ({ ...acc, [c.key]: '' }), {}))
    setMostrarForm(true)
  }
  const abrirEditar = (item) => {
    setEditando(item.id)
    setForm(campos.reduce((acc, c) => ({ ...acc, [c.key]: item[c.key] ?? '' }), {}))
    setMostrarForm(true)
  }
  const guardar = () => {
    if (editando) { onEditar(editando, form) }
    else { onAgregar(form) }
    setMostrarForm(false)
    setForm({})
    setEditando(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-800">{HERRAMIENTA_TITULO[tipo]}</h2>
        <button onClick={abrirNuevo} className="flex items-center gap-2 bg-pibox-purple text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-pibox-purple-dark transition-all">
          <Plus size={16} /> Agregar
        </button>
      </div>

      {mostrarForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">{editando ? 'Editar' : 'Nuevo'} elemento</h3>
            <button onClick={() => setMostrarForm(false)}><X size={18} className="text-gray-400" /></button>
          </div>
          <div className="space-y-3">
            {campos.map(c => (
              <div key={c.key}>
                <label className="block text-xs font-semibold text-gray-500 mb-1">{c.label}</label>
                {c.textarea ? (
                  <textarea value={form[c.key] || ''} onChange={e => setForm(f => ({ ...f, [c.key]: e.target.value }))} rows={3}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange resize-none" />
                ) : (
                  <input type="text" value={form[c.key] || ''} onChange={e => setForm(f => ({ ...f, [c.key]: e.target.value }))}
                    className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={guardar} className="flex-1 bg-pibox-purple text-white font-bold py-2.5 rounded-xl hover:bg-pibox-purple-dark transition-all">
              {editando ? 'Guardar cambios' : 'Agregar'}
            </button>
            <button onClick={() => setMostrarForm(false)} className="px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-2">
        {items.length === 0 ? (
          <div className="p-6 text-center text-gray-400 text-sm">Sin elementos.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="flex-1 min-w-0 text-sm text-gray-700 truncate">
                  <span className="font-semibold">{item.asunto || item.titulo || item.objecion?.substring(0, 60)}</span>
                </div>
                <button onClick={() => abrirEditar(item)} className="p-2 hover:bg-blue-50 rounded-lg flex-shrink-0">
                  <Edit2 size={15} className="text-blue-400" />
                </button>
                <button onClick={() => onEliminar(item.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0">
                  <Trash2 size={15} className="text-red-400" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
