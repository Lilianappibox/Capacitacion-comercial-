import { createContext, useContext, useState, useEffect } from 'react'
import { eliminarArchivo } from '../utils/fileStorage'
import { RANKING_INICIAL, getNivel, MODULES, GUIONES, TRIVIA_PREGUNTAS, CAPSULAS, HERRAMIENTAS_COMERCIALES } from '../data/content'
import { USUARIOS_INICIALES } from '../data/usuarios'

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

function checkResetMensual(usuarios, ranking) {
  const mesActual = getMesActual()
  const ultimoReset = localStorage.getItem('pibox-ultimo-reset')
  if (ultimoReset === mesActual) return { resetHecho: false }

  // Guardar historial del mes anterior
  const historialPrev = JSON.parse(localStorage.getItem('pibox-historial') || '[]')
  const mesAnterior = ultimoReset || mesActual

  // Snapshot de puntos actuales de todos los usuarios
  const snapshot = usuarios.map(u => ({
    email: u.email,
    nombre: u.nombre,
    puntos: getPuntosUsuario(u.email),
    completados: ranking.find(r => r.email === u.email)?.completados || 0,
  })).filter(u => u.puntos > 0)

  if (snapshot.length > 0) {
    historialPrev.unshift({ mes: mesAnterior, usuarios: snapshot })
    localStorage.setItem('pibox-historial', JSON.stringify(historialPrev))
  }

  // Resetear puntos de todos los usuarios
  usuarios.forEach(u => {
    localStorage.setItem(`pibox-puntos-${u.email}`, '0')
    localStorage.removeItem(`pibox-progreso-${u.email}`)
    localStorage.removeItem(`pibox-act-vistos-${u.email}`)
    localStorage.removeItem(`pibox-procesos-progreso-${u.email}`)
  })

  // Resetear ranking a 0 puntos
  const nuevoRanking = ranking.map(r => ({ ...r, puntos: 0, completados: 0 }))
  localStorage.setItem('pibox-ranking', JSON.stringify(nuevoRanking))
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
  const [historial, setHistorial] = useState(() =>
    JSON.parse(localStorage.getItem('pibox-historial') || '[]')
  )
  const [ranking, setRanking] = useState(() => {
    const usuariosActuales = getUsuarios()
    const saved = localStorage.getItem('pibox-ranking')
    const rankingActual = saved ? JSON.parse(saved) : RANKING_INICIAL
    // Verificar reset mensual al iniciar
    const { resetHecho, nuevoRanking } = checkResetMensual(usuariosActuales, rankingActual)
    if (resetHecho) {
      setHistorial(JSON.parse(localStorage.getItem('pibox-historial') || '[]'))
      return nuevoRanking
    }
    return rankingActual
  })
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

  // Limpiar admins del ranking al iniciar
  useEffect(() => {
    setRanking(prev => prev.filter(r => {
      const u = usuarios.find(u => u.email === r.email)
      return !u || u.rol !== 'admin'
    }))
  }, [])

  // Cargar datos del usuario al iniciar sesión
  useEffect(() => {
    if (usuario && usuario.rol !== 'admin') {
      setProgreso(getProgresoUsuario(usuario.email))
      setPuntosTotales(getPuntosUsuario(usuario.email))
    }
  }, [usuario?.email])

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

  useEffect(() => {
    if (usuario) localStorage.setItem(`pibox-puntos-${usuario.email}`, String(puntosTotales))
  }, [puntosTotales])

  useEffect(() => {
    localStorage.setItem('pibox-ranking', JSON.stringify(ranking))
  }, [ranking])

  useEffect(() => {
    localStorage.setItem('pibox-biblioteca', JSON.stringify(biblioteca))
  }, [biblioteca])

  useEffect(() => {
    localStorage.setItem('pibox-usuarios', JSON.stringify(usuarios))
  }, [usuarios])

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
    const nuevosPuntos = puntosTotales + puntosGanados
    setPuntosTotales(nuevosPuntos)
    actualizarRanking(usuario, puntosGanados, 1)
    return nuevosPuntos
  }

  const sumarPuntos = (pts) => {
    if (usuario?.rol === 'admin') return 0
    const nuevosPuntos = puntosTotales + pts
    setPuntosTotales(nuevosPuntos)
    actualizarRanking(usuario, pts, 0)
    return nuevosPuntos
  }

  const actualizarRanking = (u, pts, modulos) => {
    if (!u || u.rol === 'admin') return
    setRanking(prev => {
      const lista = [...prev]
      const idx = lista.findIndex(r => r.email === u.email)
      if (idx >= 0) {
        lista[idx] = { ...lista[idx], puntos: lista[idx].puntos + pts, completados: (lista[idx].completados || 0) + modulos }
      } else {
        lista.push({ nombre: u.nombre, email: u.email, puntos: pts, nivel: getNivel(pts).nombre, completados: modulos })
      }
      return lista.filter(r => r.rol !== 'admin').sort((a, b) => b.puntos - a.puntos)
    })
  }

  useEffect(() => { localStorage.setItem('pibox-flujos', JSON.stringify(flujos)) }, [flujos])

  useEffect(() => { localStorage.setItem('pibox-actualizaciones', JSON.stringify(actualizaciones)) }, [actualizaciones])
  useEffect(() => { localStorage.setItem('pibox-modulos', JSON.stringify(modulos)) }, [modulos])
  useEffect(() => { localStorage.setItem('pibox-guiones', JSON.stringify(guiones)) }, [guiones])
  useEffect(() => { localStorage.setItem('pibox-trivia', JSON.stringify(trivia)) }, [trivia])
  useEffect(() => { localStorage.setItem('pibox-capsulas', JSON.stringify(capsulas)) }, [capsulas])
  useEffect(() => { localStorage.setItem('pibox-herramientas', JSON.stringify(herramientas)) }, [herramientas])

  // CRUD contenido
  const crudContent = (setter) => ({
    agregar: (item) => setter(prev => [...prev, { ...item, id: Date.now() }]),
    editar: (id, datos) => setter(prev => prev.map(i => i.id === id ? { ...i, ...datos } : i)),
    eliminar: (id) => setter(prev => prev.filter(i => i.id !== id)),
  })
  const crudModulos = crudContent(setModulos)
  const crudGuiones = crudContent(setGuiones)
  const crudTrivia = crudContent(setTrivia)
  const crudCapsulas = crudContent(setCapsulas)

  const editarHerramienta = (tipo, id, datos) =>
    setHerramientas(prev => ({ ...prev, [tipo]: prev[tipo].map(i => i.id === id ? { ...i, ...datos } : i) }))
  const agregarHerramienta = (tipo, item) =>
    setHerramientas(prev => ({ ...prev, [tipo]: [...prev[tipo], { ...item, id: Date.now() }] }))
  const eliminarHerramienta = (tipo, id) =>
    setHerramientas(prev => ({ ...prev, [tipo]: prev[tipo].filter(i => i.id !== id) }))

  const agregarActualizacion = (datos) => setActualizaciones(prev => [{ ...datos, id: Date.now() }, ...prev])
  const editarActualizacion = (id, datos) => setActualizaciones(prev => prev.map(a => a.id === id ? { ...a, ...datos } : a))
  const eliminarActualizacion = (id) => {
    eliminarArchivo(`img-${id}`).catch(() => {})
    eliminarArchivo(`doc-${id}`).catch(() => {})
    setActualizaciones(prev => prev.filter(a => a.id !== id))
  }

  const agregarFlujo = (datos) => setFlujos(prev => [{ ...datos, id: Date.now() }, ...prev])
  const editarFlujo = (id, datos) => setFlujos(prev => prev.map(f => f.id === id ? { ...f, ...datos } : f))
  const eliminarFlujo = (id) => setFlujos(prev => prev.filter(f => f.id !== id))

  const agregarDocumento = (doc) => setBiblioteca(prev => [doc, ...prev])
  const eliminarDocumento = (id) => {
    eliminarArchivo(id).catch(() => {})
    setBiblioteca(prev => prev.filter(d => d.id !== id))
  }

  // Gestión de usuarios (solo admin)
  const agregarUsuario = (datos) => {
    const nuevo = { ...datos, id: Date.now(), activo: true }
    setUsuarios(prev => [...prev, nuevo])
  }

  const editarUsuario = (id, cambios) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...cambios } : u))
    // Si se edita el usuario actual, actualizar sesión
    if (usuario?.id === id) setUsuario(prev => ({ ...prev, ...cambios }))
  }

  const eliminarUsuario = (id) => {
    setUsuarios(prev => prev.filter(u => u.id !== id))
  }

  const cambiarPassword = (id, nuevaPassword) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, password: nuevaPassword } : u))
  }

  return (
    <AppContext.Provider value={{
      usuario, isAdmin, login, logout,
      usuarios, agregarUsuario, editarUsuario, eliminarUsuario, cambiarPassword,
      progreso, puntosTotales, completarModulo, sumarPuntos,
      historial, mesActual: getMesActual(),
      ranking, setRanking,
      biblioteca, agregarDocumento, eliminarDocumento,
      flujos, agregarFlujo, editarFlujo, eliminarFlujo,
      actualizaciones, agregarActualizacion, editarActualizacion, eliminarActualizacion,
      modulos, setModulos,
      guiones, setGuiones,
      trivia, setTrivia,
      capsulas, setCapsulas,
      herramientas, editarHerramienta, agregarHerramienta, eliminarHerramienta, setHerramientas,
      nivel: getNivel(puntosTotales),
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
