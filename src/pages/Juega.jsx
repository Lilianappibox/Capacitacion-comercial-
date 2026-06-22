import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { Timer, Star, Trophy, RefreshCw, CheckCircle, XCircle } from 'lucide-react'
import Crucigrama from './Crucigrama'

function Trivia({ onBack }) {
  const { sumarPuntos, trivia: TRIVIA_PREGUNTAS } = useApp()
  const [preguntas] = useState(() => [...TRIVIA_PREGUNTAS].sort(() => Math.random() - 0.5).slice(0, 8))
  const [actual, setActual] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [puntos, setPuntos] = useState(0)
  const [respuestas, setRespuestas] = useState([])
  const [tiempo, setTiempo] = useState(20)
  const [terminado, setTerminado] = useState(false)
  const [mostrarExplicacion, setMostrarExplicacion] = useState(false)

  useEffect(() => {
    if (terminado || seleccion !== null) return
    if (tiempo <= 0) { handleRespuesta(-1); return }
    const t = setTimeout(() => setTiempo(t => t - 1), 1000)
    return () => clearTimeout(t)
  }, [tiempo, terminado, seleccion])

  const handleRespuesta = (idx) => {
    if (seleccion !== null) return
    setSeleccion(idx)
    const pregunta = preguntas[actual]
    const correcta = idx === pregunta.correcta
    const pts = correcta ? pregunta.puntos + Math.floor(tiempo / 2) : 0
    setPuntos(p => p + pts)
    setRespuestas(r => [...r, { correcta, pts }])
    setMostrarExplicacion(true)
  }

  const siguiente = () => {
    setMostrarExplicacion(false)
    setSeleccion(null)
    setTiempo(20)
    if (actual + 1 >= preguntas.length) {
      sumarPuntos(puntos)
      setTerminado(true)
    } else {
      setActual(a => a + 1)
    }
  }

  if (terminado) {
    const correctas = respuestas.filter(r => r.correcta).length
    const pct = Math.round((correctas / preguntas.length) * 100)
    return (
      <div className="text-center max-w-md mx-auto py-10">
        <div className="text-6xl mb-4">{pct >= 70 ? '🏆' : pct >= 50 ? '👍' : '📚'}</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Trivia completada!</h2>
        <p className="text-gray-500 mb-6">{correctas} de {preguntas.length} correctas</p>
        <div className="bg-pibox-orange text-white rounded-2xl p-6 mb-6">
          <p className="text-4xl font-bold">+{puntos}</p>
          <p className="text-sm opacity-80">puntos ganados</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
          {respuestas.map((r, i) => (
            <div key={i} className={`p-3 rounded-xl flex items-center gap-2 ${r.correcta ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {r.correcta ? <CheckCircle size={16} /> : <XCircle size={16} />}
              <span className="font-medium">Pregunta {i + 1}</span>
              {r.correcta && <span className="ml-auto font-bold">+{r.pts}</span>}
            </div>
          ))}
        </div>
        <button onClick={onBack} className="w-full bg-pibox-purple text-white font-bold py-3 rounded-xl">
          Volver al menú de juegos
        </button>
      </div>
    )
  }

  const pregunta = preguntas[actual]

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 bg-gray-100 rounded-full h-2">
          <div className="bg-pibox-orange h-2 rounded-full transition-all" style={{ width: `${(actual / preguntas.length) * 100}%` }} />
        </div>
        <span className="text-sm text-gray-500 font-medium">{actual + 1}/{preguntas.length}</span>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full font-bold text-sm
          ${tiempo > 10 ? 'bg-green-100 text-green-700' : tiempo > 5 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-600'}`}>
          <Timer size={14} />
          {tiempo}s
        </div>
        <div className="flex items-center gap-1 text-pibox-orange font-bold text-sm">
          <Star size={14} fill="currentColor" />
          {puntos}
        </div>
      </div>

      {/* Categoria */}
      <span className="text-xs font-semibold text-pibox-purple bg-purple-50 px-3 py-1 rounded-full">
        {pregunta.categoria}
      </span>

      {/* Pregunta */}
      <h2 className="text-lg font-bold text-gray-800 my-4 leading-tight">{pregunta.pregunta}</h2>

      {/* Opciones */}
      <div className="space-y-3 mb-4">
        {pregunta.opciones.map((op, i) => {
          let style = 'border-gray-200 bg-white text-gray-700 hover:border-pibox-purple/40'
          if (seleccion !== null) {
            if (i === pregunta.correcta) style = 'border-green-400 bg-green-50 text-green-800'
            else if (i === seleccion) style = 'border-red-400 bg-red-50 text-red-700'
            else style = 'border-gray-100 bg-gray-50 text-gray-400'
          }
          return (
            <button
              key={i}
              onClick={() => handleRespuesta(i)}
              disabled={seleccion !== null}
              className={`w-full p-4 rounded-xl border-2 text-left font-medium text-sm transition-all ${style}`}
            >
              <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
              {op}
            </button>
          )
        })}
      </div>

      {/* Explicación */}
      {mostrarExplicacion && (
        <div className={`p-4 rounded-xl mb-4 slide-up ${seleccion === pregunta.correcta ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className="text-sm font-semibold mb-1">{seleccion === pregunta.correcta ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
          <p className="text-sm text-gray-700">{pregunta.explicacion}</p>
        </div>
      )}

      {mostrarExplicacion && (
        <button
          onClick={siguiente}
          className="w-full bg-pibox-orange text-white font-bold py-3 rounded-xl hover:bg-pibox-orange-dark transition-all"
        >
          {actual + 1 >= preguntas.length ? 'Ver resultados' : 'Siguiente →'}
        </button>
      )}
    </div>
  )
}

function MemoriaJuego({ onBack }) {
  const { sumarPuntos, modulos: MODULES } = useApp()
  const pares = MODULES.slice(0, 6).map(m => ({ id: m.id, emoji: m.emoji, titulo: m.titulo.split(' ').slice(0, 2).join(' ') }))
  const [cartas] = useState(() => {
    const todas = [...pares.map((p, i) => ({ ...p, key: `a${i}` })), ...pares.map((p, i) => ({ ...p, key: `b${i}` }))]
    return todas.sort(() => Math.random() - 0.5)
  })
  const [volteadas, setVolteadas] = useState([])
  const [encontradas, setEncontradas] = useState([])
  const [intentos, setIntentos] = useState(0)
  const [terminado, setTerminado] = useState(false)

  const voltear = (key) => {
    if (volteadas.length === 2 || volteadas.includes(key) || encontradas.includes(cartas.find(c => c.key === key)?.id)) return
    const nuevas = [...volteadas, key]
    setVolteadas(nuevas)
    if (nuevas.length === 2) {
      setIntentos(i => i + 1)
      const [a, b] = nuevas.map(k => cartas.find(c => c.key === k))
      if (a.id === b.id) {
        const nuevasEncontradas = [...encontradas, a.id]
        setEncontradas(nuevasEncontradas)
        setVolteadas([])
        if (nuevasEncontradas.length === pares.length) {
          const pts = Math.max(0, 100 - intentos * 5)
          sumarPuntos(pts)
          setTerminado(true)
        }
      } else {
        setTimeout(() => setVolteadas([]), 900)
      }
    }
  }

  if (terminado) {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Encontraste todos los pares!</h2>
        <p className="text-gray-500 mb-4">{intentos} intentos</p>
        <p className="text-pibox-orange font-bold text-lg mb-6">+{Math.max(0, 100 - intentos * 5)} puntos</p>
        <button onClick={onBack} className="bg-pibox-purple text-white font-bold px-8 py-3 rounded-xl">Volver</button>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-700">Pares encontrados: {encontradas.length}/{pares.length}</h3>
        <span className="text-sm text-gray-500">Intentos: {intentos}</span>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {cartas.map(carta => {
          const visible = volteadas.includes(carta.key) || encontradas.includes(carta.id)
          return (
            <button
              key={carta.key}
              onClick={() => voltear(carta.key)}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-all
                ${visible
                  ? encontradas.includes(carta.id)
                    ? 'bg-green-100 border-2 border-green-300 text-green-700'
                    : 'bg-pibox-orange/10 border-2 border-pibox-orange text-pibox-orange'
                  : 'bg-pibox-purple hover:bg-pibox-purple-light cursor-pointer'
                }`}
            >
              {visible ? (
                <>
                  <span className="text-2xl">{carta.emoji}</span>
                  <span className="text-xs mt-1 leading-tight text-center">{carta.titulo}</span>
                </>
              ) : (
                <span className="text-2xl text-white opacity-60">?</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Juega() {
  const [juego, setJuego] = useState(null)

  if (juego === 'trivia') return (
    <div className="p-6 max-w-2xl mx-auto">
      <button onClick={() => setJuego(null)} className="text-pibox-orange text-sm font-semibold mb-4 hover:underline">← Volver</button>
      <Trivia onBack={() => setJuego(null)} />
    </div>
  )

  if (juego === 'memoria') return (
    <div className="p-6 max-w-2xl mx-auto">
      <button onClick={() => setJuego(null)} className="text-pibox-orange text-sm font-semibold mb-4 hover:underline">← Volver</button>
      <h2 className="text-xl font-bold text-gray-800 mb-6">🃏 Juego de Memoria — Servicios Pibox</h2>
      <MemoriaJuego onBack={() => setJuego(null)} />
    </div>
  )

  if (juego === 'crucigrama') return (
    <div className="p-6 max-w-2xl mx-auto">
      <button onClick={() => setJuego(null)} className="text-pibox-orange text-sm font-semibold mb-4 hover:underline">← Volver</button>
      <h2 className="text-xl font-bold text-gray-800 mb-1">📝 Crucigrama Logístico</h2>
      <p className="text-gray-500 text-sm mb-6">Términos de logística de última milla y Pibox</p>
      <Crucigrama onBack={() => setJuego(null)} />
    </div>
  )

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🎮 Zona de Juegos</h1>
        <p className="text-gray-500 text-sm mt-1">Aprende jugando y gana puntos para el ranking</p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <button
          onClick={() => setJuego('trivia')}
          className="bg-gradient-to-br from-pibox-purple to-pibox-purple-light text-white rounded-2xl p-8 text-left hover:shadow-xl transition-all hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">🧠</div>
          <h2 className="text-xl font-bold mb-2">Trivia Pibox</h2>
          <p className="text-sm text-white/70 mb-4">8 preguntas aleatorias sobre el producto, procesos y plataforma. Responde rápido para ganar más puntos.</p>
          <div className="bg-white/20 rounded-lg px-3 py-2 text-sm font-semibold inline-block">
            Hasta +120 puntos
          </div>
        </button>

        <button
          onClick={() => setJuego('memoria')}
          className="bg-gradient-to-br from-pibox-orange to-orange-400 text-white rounded-2xl p-8 text-left hover:shadow-xl transition-all hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">🃏</div>
          <h2 className="text-xl font-bold mb-2">Memoria de Servicios</h2>
          <p className="text-sm text-white/70 mb-4">Encuentra los pares de servicios Pibox. Mientras menos intentos uses, más puntos ganarás.</p>
          <div className="bg-white/20 rounded-lg px-3 py-2 text-sm font-semibold inline-block">
            Hasta +100 puntos
          </div>
        </button>

        <button
          onClick={() => setJuego('crucigrama')}
          className="bg-gradient-to-br from-teal-600 to-teal-500 text-white rounded-2xl p-8 text-left hover:shadow-xl transition-all hover:-translate-y-1"
        >
          <div className="text-5xl mb-4">📝</div>
          <h2 className="text-xl font-bold mb-2">Crucigrama Logístico</h2>
          <p className="text-sm text-white/70 mb-4">Completa el crucigrama con términos de logística de última milla y del producto Pibox.</p>
          <div className="bg-white/20 rounded-lg px-3 py-2 text-sm font-semibold inline-block">
            Hasta +90 puntos
          </div>
        </button>

        <div className="bg-gray-100 rounded-2xl p-6 border-2 border-dashed border-gray-200 text-center opacity-60 flex flex-col items-center justify-center">
          <div className="text-4xl mb-2">🎯</div>
          <h3 className="font-bold text-gray-600">Próximamente: Simulador de Objeciones</h3>
          <p className="text-sm text-gray-500 mt-1">Practica el manejo de objeciones con escenarios reales de ventas</p>
        </div>
      </div>
    </div>
  )
}
