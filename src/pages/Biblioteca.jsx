import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { FileText, Presentation, Table, Search, Upload, Download, Eye, X, FileX, Loader, Link, ExternalLink, Plus, Trash2, LayoutGrid } from 'lucide-react'
import { obtenerArchivo } from '../utils/fileStorage'

const TIPO_ICON = {
  PDF: FileText,
  Presentación: Presentation,
  Excel: Table,
  Word: FileText,
}

const TIPO_COLOR = {
  PDF: 'text-red-500 bg-red-50',
  Presentación: 'text-blue-500 bg-blue-50',
  Excel: 'text-green-500 bg-green-50',
  Word: 'text-blue-600 bg-blue-50',
}

const CATEGORIAS = ['Todos', 'Inducción', 'Propuestas', 'Servicios', 'Estrategia', 'Tarifas', 'Procesos']

const CAT_COLORS = {
  'Políticas': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  'Plataformas': 'bg-blue-50 text-blue-700 border-blue-200',
  'Formularios': 'bg-green-50 text-green-700 border-green-200',
  'Herramientas': 'bg-purple-50 text-purple-700 border-purple-200',
  'Drive': 'bg-orange-50 text-orange-700 border-orange-200',
  'Otros': 'bg-gray-50 text-gray-600 border-gray-200',
}

const LINKS_INICIALES = [
  {
    id: 1, titulo: 'Login Pibox', url: 'https://www.pibox.app/', categoria: 'Plataformas',
    descripcion: 'Dashboard principal Pibox'
  },
  {
    id: 2, titulo: 'Login Picap Rent', url: 'https://picap.rent/login', categoria: 'Plataformas',
    descripcion: 'Dashboard Rent B2B'
  },
  {
    id: 3, titulo: 'Ingreso CRM HubSpot', url: 'https://app.hubspot.com/login', categoria: 'Plataformas',
    descripcion: 'CRM de gestión comercial'
  },
  {
    id: 4, titulo: 'Negocios CRM', url: 'https://app.hubspot.com/contacts/20326442/objects/0-3/views/all/list', categoria: 'Plataformas',
    descripcion: 'Vista de negocios en HubSpot'
  },
  {
    id: 5, titulo: 'Login Tableau', url: 'https://sso.online.tableau.com/', categoria: 'Plataformas',
    descripcion: 'Acceso a tableros de datos'
  },
  {
    id: 6, titulo: 'Monthly Sales', url: 'https://us-east-1.online.tableau.com/#/site/picap/views/DashboardComercialV2/Monthlysales?:iid=1', categoria: 'Plataformas',
    descripcion: 'Tablero de ventas mensual'
  },
  {
    id: 7, titulo: 'Dashboard KAMs', url: 'https://us-east-1.online.tableau.com/#/site/picap/views/Dashboard_KAMs/DashboardKAMs', categoria: 'Plataformas',
    descripcion: 'Análisis de cuentas por KAM'
  },
  {
    id: 8, titulo: 'Comisiones KAM', url: 'https://us-east-1.online.tableau.com/#/site/picap/views/ComisionesKAMPibox/VentasKAM?:iid=1', categoria: 'Plataformas',
    descripcion: 'Tablero de comisiones KAM'
  },
  {
    id: 9, titulo: 'Operaciones Tableau', url: 'https://us-east-1.online.tableau.com/#/site/picap/views/PiboxServicesPiboxData/Operations?:iid=2', categoria: 'Plataformas',
    descripcion: 'Tablero Pibox operaciones'
  },
  {
    id: 10, titulo: 'Formulario Cliente Nuevo', url: 'https://docs.google.com/forms/d/e/1FAIpQLSdgQBykxx56qlr0cMUuaSTr8V9Xl_0frdx7Vgx8Lo9qZGMQ2g/viewform', categoria: 'Formularios',
    descripcion: 'Registro de nuevas negociaciones'
  },
  {
    id: 11, titulo: 'Configuración Tarifas', url: 'https://docs.google.com/forms/d/e/1FAIpQLSfz-dKM4ID5L6Bc14Qp0sYTcAKSBye_JKziE9wZ5TDwkSgmQQ/viewform', categoria: 'Formularios',
    descripcion: 'Formulario de configuración de tarifas'
  },
  {
    id: 12, titulo: 'Requerimiento Operaciones', url: 'https://docs.google.com/forms/d/e/1FAIpQLScb7h8vIGEouxAJhBaNs3NDxI1vdPXnHkuwQW1a-J1dstUX6Q/viewform', categoria: 'Formularios',
    descripcion: 'Formulario de requerimiento a operaciones'
  },
  {
    id: 13, titulo: 'Políticas Comerciales', url: 'https://drive.google.com/', categoria: 'Políticas',
    descripcion: 'Categorización de cuentas, asignación y comisiones'
  },
  {
    id: 14, titulo: 'Manual de Marca Pibox', url: 'https://picap.invisionapp.com/dsm/picap/picap-brandbook/folder/colors/5dc5880ecab185f62cf73f53', categoria: 'Herramientas',
    descripcion: 'Brandbook y guía de identidad visual'
  },
  {
    id: 15, titulo: 'Clientes Bloqueados', url: 'https://docs.google.com/spreadsheets/d/1wscRbH9bqEjkImSx9CBqkekBoM2U31bzHhdBamkuaqM/edit#gid=0', categoria: 'Drive',
    descripcion: 'Clientes críticos - área financiera'
  },
  {
    id: 16, titulo: 'Picap B2B / Nueva Negociación', url: 'https://docs.google.com/spreadsheets/d/1SqfQXqEQYwZo8_nLB5BggFlqGmpDt7l1gOocbmHoYf4/edit#gid=0', categoria: 'Drive',
    descripcion: 'Base de nuevas negociaciones comerciales'
  },
  {
    id: 17, titulo: 'Cierre Comercial', url: 'https://docs.google.com/presentation/d/1H_GBp3K4BZD0IUNMAgfQfqE8bTZDg0srsy4iZOX15DQ/edit#slide=id.p', categoria: 'Drive',
    descripcion: 'Informe cierre comercial mensual'
  },
]

const LINK_CATEGORIAS = ['Todas', 'Plataformas', 'Formularios', 'Políticas', 'Herramientas', 'Drive']

function SeccionLinks({ isAdmin }) {
  const [links, setLinks] = useState(() => {
    const saved = localStorage.getItem('pibox-links')
    return saved ? JSON.parse(saved) : LINKS_INICIALES
  })
  const [catFiltro, setCatFiltro] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({ titulo: '', url: '', categoria: 'Plataformas', descripcion: '' })

  const guardar = (nuevos) => {
    setLinks(nuevos)
    localStorage.setItem('pibox-links', JSON.stringify(nuevos))
  }

  const agregarLink = () => {
    if (!form.titulo.trim() || !form.url.trim()) return
    const url = form.url.startsWith('http') ? form.url : `https://${form.url}`
    guardar([{ ...form, url, id: Date.now() }, ...links])
    setForm({ titulo: '', url: '', categoria: 'Plataformas', descripcion: '' })
    setMostrarForm(false)
  }

  const eliminarLink = (id) => guardar(links.filter(l => l.id !== id))

  const filtrados = links.filter(l => {
    const matchCat = catFiltro === 'Todas' || l.categoria === catFiltro
    const matchBusq = !busqueda || l.titulo.toLowerCase().includes(busqueda.toLowerCase()) || l.descripcion.toLowerCase().includes(busqueda.toLowerCase())
    return matchCat && matchBusq
  })

  const porCategoria = LINK_CATEGORIAS.filter(c => c !== 'Todas').reduce((acc, cat) => {
    const items = filtrados.filter(l => l.categoria === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <div>
      {/* Barra superior */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar links..."
            className="w-full pl-9 pr-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pibox-orange"
          />
        </div>
        {isAdmin && (
          <button
            onClick={() => setMostrarForm(v => !v)}
            className="flex items-center gap-2 bg-pibox-orange text-white font-bold px-4 py-2.5 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all flex-shrink-0"
          >
            <Plus size={15} /> Nuevo link
          </button>
        )}
      </div>

      {/* Formulario nuevo link */}
      {mostrarForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
          <h3 className="font-bold text-gray-800 mb-4 text-sm flex items-center gap-2"><Link size={15} className="text-pibox-orange" /> Agregar enlace de consulta</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Título *</label>
              <input value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })}
                placeholder="Ej: Dashboard ventas" className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Categoría</label>
              <select value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange">
                {LINK_CATEGORIAS.filter(c => c !== 'Todas').map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">URL *</label>
              <input value={form.url} onChange={e => setForm({ ...form, url: e.target.value })}
                placeholder="https://..." className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Descripción</label>
              <input value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })}
                placeholder="Para qué sirve este enlace" className="w-full border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pibox-orange" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => setMostrarForm(false)} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2 rounded-xl text-sm">Cancelar</button>
            <button onClick={agregarLink} className="flex-1 bg-pibox-orange text-white font-bold py-2 rounded-xl text-sm hover:bg-pibox-orange-dark transition-all">Guardar enlace</button>
          </div>
        </div>
      )}

      {/* Filtros de categoría */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {LINK_CATEGORIAS.map(c => (
          <button key={c} onClick={() => setCatFiltro(c)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all
              ${catFiltro === c ? 'bg-pibox-purple text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Links agrupados por categoría */}
      {catFiltro === 'Todas' ? (
        <div className="space-y-6">
          {Object.entries(porCategoria).map(([cat, items]) => (
            <div key={cat}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${CAT_COLORS[cat] || CAT_COLORS['Otros']}`}>{cat}</span>
                <span className="text-xs text-gray-400">{items.length} enlaces</span>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {items.map(link => <LinkCard key={link.id} link={link} isAdmin={isAdmin} onEliminar={eliminarLink} />)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {filtrados.map(link => <LinkCard key={link.id} link={link} isAdmin={isAdmin} onEliminar={eliminarLink} />)}
        </div>
      )}

      {filtrados.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <Link size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium text-sm">No se encontraron enlaces</p>
        </div>
      )}
    </div>
  )
}

function LinkCard({ link, isAdmin, onEliminar }) {
  const colorClass = CAT_COLORS[link.categoria] || CAT_COLORS['Otros']
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${colorClass}`}>
          <ExternalLink size={15} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-bold text-gray-800 text-sm leading-tight truncate">{link.titulo}</p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border flex-shrink-0 ${colorClass}`}>{link.categoria}</span>
          </div>
          {link.descripcion && <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{link.descripcion}</p>}
          <p className="text-xs text-gray-300 mt-1 truncate">{link.url}</p>
          <div className="flex items-center gap-2 mt-3">
            <a href={link.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-pibox-purple/10 text-pibox-purple hover:bg-pibox-purple/20 transition-all">
              <ExternalLink size={12} /> Abrir
            </a>
            {isAdmin && (
              <button onClick={() => onEliminar(link.id)}
                className="ml-auto p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-400 transition-all">
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ModalVistaPrevia({ doc, onClose }) {
  const [archivoData, setArchivoData] = useState(null)
  const [blobUrl, setBlobUrl] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    if (!doc.hasFile) { setCargando(false); return }
    obtenerArchivo(doc.id).then(res => {
      setArchivoData(res)
      if (res?.dataUrl) {
        // Convertir dataUrl a Blob URL para que funcione en iframe (Chrome bloquea data: URLs)
        fetch(res.dataUrl).then(r => r.blob()).then(blob => {
          setBlobUrl(URL.createObjectURL(blob))
        })
      }
      setCargando(false)
    }).catch(() => setCargando(false))
    return () => { if (blobUrl) URL.revokeObjectURL(blobUrl) }
  }, [doc.id])

  const esPDF = doc.tipo === 'PDF'
  const tieneArchivo = doc.hasFile && archivoData?.dataUrl

  const handleDescargar = () => {
    if (!archivoData?.dataUrl) return
    const a = document.createElement('a')
    a.href = archivoData.dataUrl
    a.download = archivoData.fileName || doc.fileName || doc.nombre
    a.click()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/80" onClick={onClose}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-gray-900 flex-shrink-0" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${TIPO_COLOR[doc.tipo] || 'text-gray-500 bg-gray-100'}`}>
            {(() => { const Icon = TIPO_ICON[doc.tipo] || FileText; return <Icon size={16} /> })()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-white text-sm truncate">{doc.nombre}</p>
            <p className="text-xs text-gray-400">{doc.tipo} · {doc.categoria}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {tieneArchivo && (
            <button
              onClick={handleDescargar}
              className="flex items-center gap-2 bg-pibox-orange hover:bg-pibox-orange-dark text-white text-sm font-bold px-4 py-2 rounded-xl transition-all"
            >
              <Download size={15} /> Descargar
            </button>
          )}
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex-1 overflow-hidden" onClick={e => e.stopPropagation()}>
        {cargando ? (
          <div className="h-full flex items-center justify-center">
            <Loader size={36} className="text-gray-400 animate-spin" />
          </div>
        ) : !tieneArchivo ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <FileX size={64} className="text-gray-600 mb-4" />
            <p className="text-white font-semibold text-lg mb-2">Sin archivo adjunto</p>
            <p className="text-gray-400 text-sm max-w-sm">Este documento aún no tiene un archivo cargado. El administrador puede subirlo desde el Admin Panel.</p>
          </div>
        ) : esPDF ? (
          <iframe
            src={blobUrl || archivoData.dataUrl}
            className="w-full h-full border-0"
            title={doc.nombre}
          />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-5 ${TIPO_COLOR[doc.tipo] || 'bg-gray-100'}`}>
              {(() => { const Icon = TIPO_ICON[doc.tipo] || FileText; return <Icon size={36} /> })()}
            </div>
            <p className="text-white font-semibold text-lg mb-2">{doc.nombre}</p>
            <p className="text-gray-400 text-sm mb-6 max-w-sm">
              Los archivos de tipo <strong className="text-gray-300">{doc.tipo}</strong> no tienen vista previa en el navegador. Descárgalo para abrirlo en tu aplicación.
            </p>
            <button
              onClick={handleDescargar}
              className="flex items-center gap-2 bg-pibox-orange hover:bg-pibox-orange-dark text-white font-bold px-6 py-3 rounded-xl transition-all text-sm"
            >
              <Download size={16} /> Descargar {archivoData?.fileName || doc.nombre}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Biblioteca() {
  const { biblioteca, isAdmin, eliminarDocumento } = useApp()
  const [tab, setTab] = useState('documentos')
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('Todos')
  const [docPreview, setDocPreview] = useState(null)

  const filtrados = biblioteca.filter(d => {
    const matchBusqueda = d.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      d.descripcion.toLowerCase().includes(busqueda.toLowerCase())
    const matchCategoria = categoria === 'Todos' || d.categoria === categoria
    return matchBusqueda && matchCategoria
  })

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📚 Biblioteca de Recursos</h1>
        <p className="text-gray-500 text-sm mt-1">Documentos y enlaces de consulta del equipo comercial</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        <button onClick={() => setTab('documentos')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
            ${tab === 'documentos' ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <LayoutGrid size={15} /> Documentos
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === 'documentos' ? 'bg-pibox-purple/10 text-pibox-purple' : 'bg-gray-200 text-gray-500'}`}>{biblioteca.length}</span>
        </button>
        <button onClick={() => setTab('links')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
            ${tab === 'links' ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <Link size={15} /> Links de consulta
        </button>
      </div>

      {tab === 'links' && <SeccionLinks isAdmin={isAdmin} />}

      {tab === 'documentos' && <>
      {/* Búsqueda */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar documentos..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pibox-orange text-sm"
        />
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIAS.map(c => (
          <button
            key={c}
            onClick={() => setCategoria(c)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all
              ${categoria === c ? 'bg-pibox-purple text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtrados.map(doc => {
          const Icon = TIPO_ICON[doc.tipo] || FileText
          const colorClass = TIPO_COLOR[doc.tipo] || 'text-gray-500 bg-gray-50'
          return (
            <div key={doc.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-gray-800 text-sm leading-tight">{doc.nombre}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${colorClass}`}>{doc.tipo}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{doc.descripcion}</p>

                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className="text-xs text-pibox-purple bg-purple-50 px-2 py-0.5 rounded-full font-medium">{doc.categoria}</span>
                    <span className="text-xs text-gray-400">{doc.fecha}</span>
                    {!doc.url && (
                      <span className="text-xs text-gray-300 italic">sin archivo</span>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => setDocPreview(doc)}
                      className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all
                        ${doc.hasFile ? 'bg-pibox-purple/10 text-pibox-purple hover:bg-pibox-purple/20' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                      title={doc.hasFile ? 'Ver documento' : 'Sin archivo adjunto'}
                    >
                      <Eye size={13} /> Ver
                    </button>
                    {doc.hasFile && (
                      <button
                        onClick={() => setDocPreview(doc)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-all"
                      >
                        <Download size={13} /> Descargar
                      </button>
                    )}
                    {isAdmin && (
                      <button
                        onClick={() => eliminarDocumento(doc.id)}
                        className="ml-auto text-xs text-red-400 hover:text-red-600 transition-colors"
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filtrados.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <FileText size={48} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No se encontraron documentos</p>
        </div>
      )}

      {isAdmin && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-5 text-center">
          <Upload size={24} className="mx-auto mb-2 text-yellow-500" />
          <p className="text-sm font-semibold text-gray-700">Agregar documentos desde el Panel Admin</p>
          <p className="text-xs text-gray-500 mt-1">Ve al Admin Panel para subir nuevos recursos a la biblioteca</p>
        </div>
      )}
      </>}

      {docPreview && <ModalVistaPrevia doc={docPreview} onClose={() => setDocPreview(null)} />}
    </div>
  )
}
