import { createContext, useContext, useState, useEffect } from 'react'
import { eliminarArchivo } from '../utils/fileStorage'
import { RANKING_INICIAL, getNivel, MODULES, GUIONES, TRIVIA_PREGUNTAS, CAPSULAS, HERRAMIENTAS_COMERCIALES } from '../data/content'
import { USUARIOS_INICIALES } from '../data/usuarios'
import { fsSet, fsListen } from '../firebase'

const AppContext = createContext(null)

const BIBLIOTECA_INICIAL = [
  { id: 1, nombre: 'Guia Inducción Pibox 2026', tipo: 'PDF', categoria: 'Inducción', fecha: '2026-05-08', descripcion: 'Guía completa de inducción para nuevos KAMs' },
  { id: 2, nombre: 'Plantilla Propuesta 2026', tipo: 'PDF', categoria: 'Propuestas', fecha: '2026-05-08', descripcion: 'Plantilla oficial para propuestas comerciales' },
  { id: 3, nombre: 'Presentación On Demand', tipo: 'Presentación', categoria: 'Servicios', fecha: '2026-05-08', descripcion: 'Deck de negociación servicio On Demand' },
  { id: 4, nombre: 'Presentación Rent B2B', tipo: 'Presentación', categoria: 'Servicios', fecha: '2026-05-08', descripcion: 'Deck de negociación Rent B2B' },
  { id: 5, nombre: 'Presentación Carga', tipo: 'Presentación', categoria: 'Servicios', fecha: '2026-05-08', descripcion: 'Deck de negociación Picarga' },
  { id: 6, nombre: 'Presentación Horas Moto', tipo: 'Presentación', categoria: 'Servicios', fecha: '2026-05-08', descripcion: 'Deck de negociación bloque de horas moto' },
  { id: 7, nombre: 'Storybrand & Buyer Persona', tipo: 'Presentación', categoria: 'Estrategia', fecha: '2026-05-08', descripcion: 'Análisis de buyer persona y storytelling de marca 2024' },
  { id: 8, nombre: 'Mensajería Pibox', tipo: 'Presentación', categoria: 'Servicios', fecha: '2026-05-08', descripcion: 'Presentación completa de servicios de mensajería' },
  { id: 9, nombre: 'Tarifario Pibox 2026', tipo: 'Excel', categoria: 'Tarifas', fecha: '2026-05-08', descripcion: 'Tarifario oficial con todas las tarifas por servicio y ciudad' },
  { id: 10, nombre: 'Procesos Pibox 2026', tipo: 'Excel', categoria: 'Procesos', fecha: '2026-05-08', descripcion: 'Procesos comerciales, checklist de capacitación y políticas CRM' },
]

const FLUJOS_INICIALES = [
  {
    id: 1,
    nombre: 'Cliente Nuevo Pibox',
    descripcion: 'Proceso desde la aceptación de propuesta hasta la activación del cliente',
    pasos: [
      { id: 11, texto: 'El cliente acepta la propuesta comercial' },
      { id: 12, texto: 'Enviar propuesta firmada y documentos de vinculación' },
      { id: 13, texto: 'Crear el cliente en el sistema (Trump/CRM)' },
      { id: 14, texto: 'Coordinar onboarding con el equipo de operaciones' },
      { id: 15, texto: 'Capacitar al cliente en la plataforma Pibox' },
      { id: 16, texto: 'Hacer seguimiento al primer pedido' },
      { id: 17, texto: 'Registrar cliente activo en HubSpot y cerrar negocio' },
    ],
  },
  {
    id: 2,
    nombre: 'Actualización de Tarifas',
    descripcion: 'Flujo para comunicar y aplicar cambios tarifarios a clientes activos',
    pasos: [
      { id: 21, texto: 'Revisar y descargar el nuevo tarifario oficial' },
      { id: 22, texto: 'Identificar clientes impactados por el cambio' },
      { id: 23, texto: 'Enviar comunicado formal con 30 días de anticipación' },
      { id: 24, texto: 'Agendar reunión de socialización con el cliente' },
      { id: 25, texto: 'Enviar plantilla de actualización de tarifas firmada' },
      { id: 26, texto: 'Actualizar condiciones en HubSpot y Trump' },
    ],
  },
  {
    id: 3,
    nombre: 'Requerimiento a Operaciones',
    descripcion: 'Cómo escalar y hacer seguimiento a requerimientos del cliente a operaciones',
    pasos: [
      { id: 31, texto: 'Identificar y documentar el requerimiento del cliente' },
      { id: 32, texto: 'Diligenciar formulario de requerimiento a operaciones' },
      { id: 33, texto: 'Confirmar recepción con el equipo de operaciones' },
      { id: 34, texto: 'Hacer seguimiento hasta obtener respuesta' },
      { id: 35, texto: 'Comunicar solución al cliente y registrar en CRM' },
    ],
  },
]

function getUsuarios() {
  const saved = localStorage.getItem('pibox-usuarios')
  if (saved) return JSON.parse(saved)
  localStorage.setItem('pibox-usuarios', JSON.stringify(USUARIOS_INICIALES))
  return USUARIOS_INICIALES
}

function getProgresoUsuario(email) {
  const saved = localStorage.getItem(`pibox-progreso-${email}`)
  return saved ? JSON.parse(saved) : {}
}

function getPuntosUsuario(email) {
  const saved = localStorage.getItem(`pibox-puntos-${email}`)
  return saved ? parseInt(saved) : 0
}

function getMesActual() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

function checkResetMensual(usuarios, ranking, historialPrev, setHistorialFn) {
  const mesActual = getMesActual()
  const ultimoReset = localStorage.getItem('pibox-ultimo-reset')
  if (ultimoReset === mesActual) return { resetHecho: false }

  const mesAnterior = ultimoReset || mesActual

  const snapshot = usuarios.map(u => ({
    email: u.email,
    nombre: u.nombre,
    puntos: getPuntosUsuario(u.email),
    completados: ranking.find(r => r.email === u.email)?.completados || 0,
  })).filter(u => u.puntos > 0)

  if (snapshot.length > 0) {
    const nuevoHistorial = [{ mes: mesAnterior, usuarios: snapshot }, ...historialPrev]
    fsSet('historial', nuevoHistorial)
    if (setHistorialFn) setHistorialFn(nuevoHistorial)
  }

  usuarios.forEach(u => {
    localStorage.setItem(`pibox-puntos-${u.email}`, '0')
    localStorage.removeItem(`pibox-progreso-${u.email}`)
    localStorage.removeItem(`pibox-act-vistos-${u.email}`)
    localStorage.removeItem(`pibox-procesos-progreso-${u.email}`)
  })

  const nuevoRanking = ranking.map(r => ({ ...r, puntos: 0, completados: 0 }))
  fsSet('ranking', nuevoRanking)
  localStorage.setItem('pibox-ultimo-reset', mesActual)

  return { resetHecho: true, nuevoRanking }
}

export function AppProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem('pibox-sesion')
    return saved ? JSON.parse(saved) : null
  })
  const [usuarios, setUsuarios] = useState(getUsuarios)
  const [progreso, setProgreso] = useState({})
  const [puntosTotales, setPuntosTotales] = useState(0)
  const [historial, setHistorial] = useState([])
  // Ranking arranca vacío — Firestore lo puebla al conectar
  const [ranking, setRanking] = useState([])
  const PERIODO_DEFAULT = { nombre: '', inicio: '', fin: '', activo: false }
  const [periodo, setPeriodo] = useState(PERIODO_DEFAULT)
  const [biblioteca, setBiblioteca] = useState(() => {
    const saved = localStorage.getItem('pibox-biblioteca')
    return saved ? JSON.parse(saved) : BIBLIOTECA_INICIAL
  })
  const [flujos, setFlujos] = useState(() => {
    const saved = localStorage.getItem('pibox-flujos')
    return saved ? JSON.parse(saved) : FLUJOS_INICIALES
  })
  const [actualizaciones, setActualizaciones] = useState(() => {
    const saved = localStorage.getItem('pibox-actualizaciones')
    return saved ? JSON.parse(saved) : []
  })
  const parseSafe = (key, fallback) => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : fallback } catch { return fallback } }
  const [modulos, setModulos] = useState(() => parseSafe('pibox-modulos', MODULES))
  const [guiones, setGuiones] = useState(() => parseSafe('pibox-guiones', GUIONES))
  const [trivia, setTrivia] = useState(() => parseSafe('pibox-trivia', TRIVIA_PREGUNTAS))
  const [capsulas, setCapsulas] = useState(() => parseSafe('pibox-capsulas', CAPSULAS))
  const [herramientas, setHerramientas] = useState(() => parseSafe('pibox-herramientas', HERRAMIENTAS_COMERCIALES))
  const [propuestas, setPropuestas] = useState(() => parseSafe('pibox-propuestas', []))

  // Cargar progreso del usuario al iniciar sesión
  useEffect(() => {
    if (usuario && usuario.rol !== 'admin') {
      setProgreso(getProgresoUsuario(usuario.email))
    }
  }, [usuario?.email])

  // Sincronizar puntosTotales desde Firestore ranking (fuente de verdad)
  useEffect(() => {
    if (!usuario || usuario.rol === 'admin') return
    const entry = ranking.find(r => r.email === usuario.email)
    if (entry !== undefined) {
      setPuntosTotales(entry?.puntos ?? 0)
    }
  }, [ranking, usuario?.email])

  useEffect(() => {
    if (usuario) {
      localStorage.setItem('pibox-sesion', JSON.stringify(usuario))
    } else {
      localStorage.removeItem('pibox-sesion')
    }
  }, [usuario])

  useEffect(() => {
    if (usuario) localStorage.setItem(`pibox-progreso-${usuario.email}`, JSON.stringify(progreso))
  }, [progreso])

  // Verificar si el período de acumulación terminó
  useEffect(() => {
    if (!periodo.activo || !periodo.fin) return
    const hoy = new Date().toISOString().split('T')[0]
    if (hoy > periodo.fin) {
      // Guardar historial del período terminado
      const snapshot = ranking.filter(r => r.puntos > 0).map(r => ({
        email: r.email, nombre: r.nombre, puntos: r.puntos, completados: r.completados || 0,
      }))
      if (snapshot.length > 0) {
        setHistorial(prev => {
          const nuevo = [{ mes: periodo.nombre || periodo.fin, usuarios: snapshot }, ...prev]
          fsSet('historial', nuevo)
          return nuevo
        })
      }
      // Resetear ranking
      const reseteado = ranking.map(r => ({ ...r, puntos: 0, completados: 0 }))
      setRanking(reseteado)
      fsSet('ranking', reseteado)
      // Desactivar período
      const periodoTerminado = { ...periodo, activo: false }
      setPeriodo(periodoTerminado)
      fsSet('periodo', periodoTerminado)
    }
  }, [periodo])

  // ── Sincronización Firestore (tiempo real) ──────────────────────────────
  useEffect(() => fsListen('ranking', [], setRanking), [])
  useEffect(() => fsListen('periodo', PERIODO_DEFAULT, setPeriodo), [])
  useEffect(() => fsListen('biblioteca', BIBLIOTECA_INICIAL, setBiblioteca), [])
  useEffect(() => fsListen('usuarios', USUARIOS_INICIALES, setUsuarios), [])
  useEffect(() => fsListen('modulos', MODULES, setModulos), [])
  useEffect(() => fsListen('guiones', GUIONES, setGuiones), [])
  useEffect(() => fsListen('trivia', TRIVIA_PREGUNTAS, setTrivia), [])
  useEffect(() => fsListen('capsulas', CAPSULAS, setCapsulas), [])
  useEffect(() => fsListen('herramientas', HERRAMIENTAS_COMERCIALES, setHerramientas), [])
  useEffect(() => fsListen('propuestas', [], setPropuestas), [])
  useEffect(() => fsListen('actualizaciones', [], setActualizaciones), [])
  useEffect(() => fsListen('flujos', FLUJOS_INICIALES, setFlujos), [])
  useEffect(() => fsListen('historial', [], setHistorial), [])

  const login = (email, password) => {
    const encontrado = usuarios.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.activo
    )
    if (!encontrado) return { ok: false, error: 'Correo o contraseña incorrectos' }
    setUsuario(encontrado)
    return { ok: true, rol: encontrado.rol }
  }

  const logout = () => {
    setUsuario(null)
    setProgreso({})
    setPuntosTotales(0)
  }

  const isAdmin = usuario?.rol === 'admin'

  const completarModulo = (moduloId, puntosGanados) => {
    if (usuario?.rol === 'admin') return
    if (progreso[moduloId]) return
    const nuevoProg = { ...progreso, [moduloId]: { completado: true, fecha: new Date().toISOString() } }
    setProgreso(nuevoProg)
    actualizarRanking(usuario, puntosGanados, 1)
  }

  const sumarPuntos = (pts) => {
    if (usuario?.rol === 'admin') return 0
    actualizarRanking(usuario, pts, 0)
    return pts
  }

  const actualizarRanking = (u, pts, mods) => {
    if (!u || u.rol === 'admin') return
    setRanking(prev => {
      const lista = [...prev]
      const idx = lista.findIndex(r => r.email === u.email)
      if (idx >= 0) {
        lista[idx] = { ...lista[idx], puntos: lista[idx].puntos + pts, completados: (lista[idx].completados || 0) + mods }
      } else {
        lista.push({ nombre: u.nombre, email: u.email, puntos: pts, nivel: getNivel(pts).nombre, completados: mods })
      }
      const next = lista.filter(r => r.rol !== 'admin').sort((a, b) => b.puntos - a.puntos)
      fsSet('ranking', next)
      return next
    })
  }

  // Los datos compartidos se persisten en Firestore (ver fsListen / fsSet en cada CRUD)

  // CRUD contenido con sync a Firestore
  const crudContent = (setter, fsKey) => ({
    agregar: (item) => setter(prev => { const next = [...prev, { ...item, id: Date.now() }]; fsSet(fsKey, next); return next }),
    editar: (id, datos) => setter(prev => { const next = prev.map(i => i.id === id ? { ...i, ...datos } : i); fsSet(fsKey, next); return next }),
    eliminar: (id) => setter(prev => { const next = prev.filter(i => i.id !== id); fsSet(fsKey, next); return next }),
  })
  const crudModulos = crudContent(setModulos, 'modulos')
  const crudGuiones = crudContent(setGuiones, 'guiones')
  const crudTrivia = crudContent(setTrivia, 'trivia')
  const crudCapsulas = crudContent(setCapsulas, 'capsulas')

  const editarHerramienta = (tipo, id, datos) =>
    setHerramientas(prev => { const next = { ...prev, [tipo]: prev[tipo].map(i => i.id === id ? { ...i, ...datos } : i) }; fsSet('herramientas', next); return next })
  const agregarHerramienta = (tipo, item) =>
    setHerramientas(prev => { const next = { ...prev, [tipo]: [...prev[tipo], { ...item, id: Date.now() }] }; fsSet('herramientas', next); return next })
  const eliminarHerramienta = (tipo, id) =>
    setHerramientas(prev => { const next = { ...prev, [tipo]: prev[tipo].filter(i => i.id !== id) }; fsSet('herramientas', next); return next })

  const agregarActualizacion = (datos) => setActualizaciones(prev => { const next = [{ ...datos, id: Date.now() }, ...prev]; fsSet('actualizaciones', next); return next })
  const editarActualizacion = (id, datos) => setActualizaciones(prev => { const next = prev.map(a => a.id === id ? { ...a, ...datos } : a); fsSet('actualizaciones', next); return next })
  const eliminarActualizacion = (id) => {
    eliminarArchivo(`img-${id}`).catch(() => {})
    eliminarArchivo(`doc-${id}`).catch(() => {})
    setActualizaciones(prev => { const next = prev.filter(a => a.id !== id); fsSet('actualizaciones', next); return next })
  }

  const agregarFlujo = (datos) => setFlujos(prev => { const next = [{ ...datos, id: Date.now() }, ...prev]; fsSet('flujos', next); return next })
  const editarFlujo = (id, datos) => setFlujos(prev => { const next = prev.map(f => f.id === id ? { ...f, ...datos } : f); fsSet('flujos', next); return next })
  const eliminarFlujo = (id) => setFlujos(prev => { const next = prev.filter(f => f.id !== id); fsSet('flujos', next); return next })

  const PUNTOS_CAPSULA_BONUS = 75

  const enviarPropuesta = (datos) => {
    const nueva = {
      ...datos,
      id: Date.now(),
      autorEmail: usuario.email,
      autorNombre: usuario.nombre,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'pendiente',
    }
    setPropuestas(prev => { const next = [nueva, ...prev]; fsSet('propuestas', next); return next })
  }

  const aprobarPropuesta = (id) => {
    setPropuestas(prev => {
      const next = prev.map(p => {
        if (p.id !== id) return p
        // Agregar cápsula al contenido de la plataforma
        setCapsulas(caps => {
          const nextCaps = [...caps, { id: Date.now(), titulo: p.titulo, dato: p.contenido, categoria: p.categoria || 'Aporte KAM', emoji: p.emoji || '⚡' }]
          fsSet('capsulas', nextCaps)
          return nextCaps
        })
        // Sumar puntos bonus al KAM autor en localStorage + ranking
        const puntosActuales = parseInt(localStorage.getItem(`pibox-puntos-${p.autorEmail}`) || '0')
        localStorage.setItem(`pibox-puntos-${p.autorEmail}`, String(puntosActuales + PUNTOS_CAPSULA_BONUS))
        setRanking(prev => {
          const lista = [...prev]
          const idx = lista.findIndex(r => r.email === p.autorEmail)
          if (idx >= 0) lista[idx] = { ...lista[idx], puntos: lista[idx].puntos + PUNTOS_CAPSULA_BONUS }
          else lista.push({ nombre: p.autorNombre, email: p.autorEmail, puntos: PUNTOS_CAPSULA_BONUS, completados: 0 })
          const sorted = lista.sort((a, b) => b.puntos - a.puntos)
          fsSet('ranking', sorted)
          return sorted
        })
        return { ...p, estado: 'aprobada' }
      })
      fsSet('propuestas', next)
      return next
    })
  }

  const rechazarPropuesta = (id, motivo = '') => {
    setPropuestas(prev => { const next = prev.map(p => p.id === id ? { ...p, estado: 'rechazada', motivo } : p); fsSet('propuestas', next); return next })
  }

  const eliminarPropuesta = (id) => setPropuestas(prev => { const next = prev.filter(p => p.id !== id); fsSet('propuestas', next); return next })

  const agregarDocumento = (docData) => setBiblioteca(prev => { const next = [docData, ...prev]; fsSet('biblioteca', next); return next })
  const eliminarDocumento = (id) => {
    eliminarArchivo(id).catch(() => {})
    setBiblioteca(prev => { const next = prev.filter(d => d.id !== id); fsSet('biblioteca', next); return next })
  }

  // Gestión de usuarios (solo admin)
  const agregarUsuario = (datos) => {
    const nuevo = { ...datos, id: Date.now(), activo: true }
    setUsuarios(prev => { const next = [...prev, nuevo]; fsSet('usuarios', next); return next })
  }

  const editarUsuario = (id, cambios) => {
    setUsuarios(prev => { const next = prev.map(u => u.id === id ? { ...u, ...cambios } : u); fsSet('usuarios', next); return next })
    if (usuario?.id === id) setUsuario(prev => ({ ...prev, ...cambios }))
  }

  const eliminarUsuario = (id) => {
    setUsuarios(prev => { const next = prev.filter(u => u.id !== id); fsSet('usuarios', next); return next })
  }

  const cambiarPassword = (id, nuevaPassword) => {
    setUsuarios(prev => { const next = prev.map(u => u.id === id ? { ...u, password: nuevaPassword } : u); fsSet('usuarios', next); return next })
  }

  const updateRanking = (nuevoRanking) => {
    setRanking(nuevoRanking)
    fsSet('ranking', nuevoRanking)
  }

  const configurarPeriodo = (inicio, fin, nombre = '') => {
    const nuevo = { inicio, fin, nombre, activo: true }
    setPeriodo(nuevo)
    fsSet('periodo', nuevo)
  }

  const resetearPeriodo = () => {
    const snapshot = ranking.filter(r => r.puntos > 0)
    if (snapshot.length > 0) {
      setHistorial(prev => {
        const nuevo = [{ mes: periodo.nombre || `${periodo.inicio} → ${periodo.fin}`, usuarios: snapshot }, ...prev]
        fsSet('historial', nuevo)
        return nuevo
      })
    }
    const reseteado = ranking.map(r => ({ ...r, puntos: 0, completados: 0 }))
    updateRanking(reseteado)
    const periodoTerminado = { ...periodo, activo: false }
    setPeriodo(periodoTerminado)
    fsSet('periodo', periodoTerminado)
    usuarios.forEach(u => localStorage.removeItem(`pibox-progreso-${u.email}`))
  }

  return (
    <AppContext.Provider value={{
      usuario, isAdmin, login, logout,
      usuarios, agregarUsuario, editarUsuario, eliminarUsuario, cambiarPassword,
      progreso, puntosTotales, completarModulo, sumarPuntos,
      historial, mesActual: getMesActual(),
      periodo, configurarPeriodo, resetearPeriodo,
      ranking, setRanking: updateRanking,
      biblioteca, agregarDocumento, eliminarDocumento,
      flujos, agregarFlujo, editarFlujo, eliminarFlujo,
      actualizaciones, agregarActualizacion, editarActualizacion, eliminarActualizacion,
      modulos, setModulos,
      guiones, setGuiones,
      trivia, setTrivia,
      capsulas, setCapsulas,
      herramientas, editarHerramienta, agregarHerramienta, eliminarHerramienta, setHerramientas,
      propuestas, enviarPropuesta, aprobarPropuesta, rechazarPropuesta, eliminarPropuesta,
      PUNTOS_CAPSULA_BONUS: 75,
      nivel: getNivel(puntosTotales),
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
