import { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { CheckCircle, RotateCcw, Flag } from 'lucide-react'

// ── Diseño del crucigrama ──────────────────────────────────────────────────
// Grid: 11 filas × 15 columnas
// Palabras verificadas sin conflictos:
//
//          0  1  2  3  4  5  6  7  8  9 10 11 12 13 14
//  row 0:           [T  R  A  C  K  I  N  G]
//  row 1:              [U  L  T  I  M  A]
//  row 2:        [E  N  T  R  E  G  A]
//  row 3:           [T  A  R  I  F  A]
//  row 4:              [G]  [N]
//  row 5:  [K]         [U]  [O]
//  row 6:  [A]         [I]  [V]            [P]
//  row 7:  [M  E  N  S  A  J  E  R  I  A] [I]
//  row 8:                          [H  U  B  S  P  O  T]
//  row 9:                          [P]  [A]  [O]
//  row 10:                         [I]  [X]  [X]  ← PIBOX col=10

const PALABRAS = [
  // Horizontales
  { num: 1,  word: 'TRACKING',   row: 0, col: 3,  dir: 'H', clue: 'Rastreo en tiempo real del recorrido de un envío' },
  { num: 3,  word: 'ULTIMA',     row: 1, col: 4,  dir: 'H', clue: '"___ milla": tramo final de distribución hasta el cliente' },
  { num: 4,  word: 'ENTREGA',    row: 2, col: 2,  dir: 'H', clue: 'Acto de llevar el paquete a manos del destinatario' },
  { num: 5,  word: 'TARIFA',     row: 3, col: 3,  dir: 'H', clue: 'Precio acordado por el servicio de mensajería' },
  { num: 10, word: 'MENSAJERIA', row: 7, col: 0,  dir: 'H', clue: 'Servicio de transporte y distribución de paquetes' },
  { num: 11, word: 'HUBSPOT',    row: 8, col: 8,  dir: 'H', clue: 'CRM utilizado por el equipo comercial de Pibox' },
  // Verticales
  { num: 2,  word: 'RUTA',       row: 0, col: 4,  dir: 'V', clue: 'Trayecto del mensajero para completar sus entregas del día' },
  { num: 6,  word: 'GUIA',       row: 4, col: 4,  dir: 'V', clue: 'Código único de rastreo que identifica cada envío' },
  { num: 7,  word: 'NOVEDAD',    row: 4, col: 6,  dir: 'V', clue: 'Evento que impide completar una entrega (ej: cliente ausente)' },
  { num: 8,  word: 'KAM',        row: 5, col: 0,  dir: 'V', clue: 'Siglas del ejecutivo de Cuentas Clave en inglés' },
  { num: 9,  word: 'PIBOX',      row: 6, col: 10, dir: 'V', clue: 'Plataforma colombiana de logística de última milla' },
]

const ROWS = 11
const COLS = 15

function buildGrid() {
  const grid = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({ answer: '', num: null, words: [] }))
  )
  PALABRAS.forEach(p => {
    for (let i = 0; i < p.word.length; i++) {
      const r = p.dir === 'H' ? p.row : p.row + i
      const c = p.dir === 'H' ? p.col + i : p.col
      grid[r][c].answer = p.word[i]
      if (!grid[r][c].words.find(w => w.num === p.num && w.dir === p.dir))
        grid[r][c].words.push({ num: p.num, dir: p.dir })
    }
    grid[p.row][p.col].num = p.num
  })
  return grid
}

const GRID = buildGrid()

// Celdas únicas para scoring
const UNIQUE_CELLS = new Set()
PALABRAS.forEach(p => {
  for (let i = 0; i < p.word.length; i++) {
    const r = p.dir === 'H' ? p.row : p.row + i
    const c = p.dir === 'H' ? p.col + i : p.col
    UNIQUE_CELLS.add(`${r},${c}`)
  }
})

export default function Crucigrama({ onBack }) {
  const { sumarPuntos } = useApp()
  const [inp, setInp] = useState({})
  const [selCell, setSelCell] = useState(null)
  const [selDir, setSelDir] = useState('H')
  const [checked, setChecked] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [terminado, setTerminado] = useState(false)
  const [revelado, setRevelado] = useState(false)
  const [pts, setPts] = useState(0)
  const refs = useRef({})

  const key = (r, c) => `${r},${c}`

  const getWordCells = (num, dir) => {
    const p = PALABRAS.find(p => p.num === num && p.dir === dir)
    if (!p) return []
    return Array.from({ length: p.word.length }, (_, i) => ({
      r: p.dir === 'H' ? p.row : p.row + i,
      c: p.dir === 'H' ? p.col + i : p.col,
    }))
  }

  const getActiveWord = () => {
    if (!selCell) return null
    const cell = GRID[selCell.r]?.[selCell.c]
    if (!cell) return null
    return cell.words.find(w => w.dir === selDir) || cell.words[0] || null
  }

  const focusCell = (r, c) => {
    setTimeout(() => refs.current[key(r, c)]?.focus(), 0)
  }

  const handleClick = (r, c) => {
    const cell = GRID[r][c]
    if (!cell.answer) return
    if (selCell?.r === r && selCell?.c === c) {
      const hasH = cell.words.some(w => w.dir === 'H')
      const hasV = cell.words.some(w => w.dir === 'V')
      if (hasH && hasV) setSelDir(d => d === 'H' ? 'V' : 'H')
    } else {
      setSelCell({ r, c })
      const hasDir = cell.words.some(w => w.dir === selDir)
      if (!hasDir && cell.words.length > 0) setSelDir(cell.words[0].dir)
    }
    focusCell(r, c)
  }

  const moveNext = (r, c) => {
    const aw = getActiveWord()
    if (!aw) return
    const cells = getWordCells(aw.num, aw.dir)
    const idx = cells.findIndex(cell => cell.r === r && cell.c === c)
    if (idx < cells.length - 1) {
      const nx = cells[idx + 1]
      setSelCell({ r: nx.r, c: nx.c })
      focusCell(nx.r, nx.c)
    }
  }

  const movePrev = (r, c) => {
    const aw = getActiveWord()
    if (!aw) return
    const cells = getWordCells(aw.num, aw.dir)
    const idx = cells.findIndex(cell => cell.r === r && cell.c === c)
    if (idx > 0) {
      const pv = cells[idx - 1]
      setSelCell({ r: pv.r, c: pv.c })
      setInp(prev => { const n = { ...prev }; n[key(pv.r, pv.c)] = ''; return n })
      focusCell(pv.r, pv.c)
    }
  }

  const handleChange = (r, c, val) => {
    const letter = val.toUpperCase().replace(/[^A-ZÁÉÍÓÚÑ]/g, '').slice(-1)
    setInp(prev => ({ ...prev, [key(r, c)]: letter }))
    setChecked(false)
    if (letter) moveNext(r, c)
  }

  const handleKeyDown = (r, c, e) => {
    if (e.key === 'Backspace') {
      if (!inp[key(r, c)]) { e.preventDefault(); movePrev(r, c) }
      else setInp(prev => ({ ...prev, [key(r, c)]: '' }))
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { setSelDir('H'); e.preventDefault() }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { setSelDir('V'); e.preventDefault() }
  }

  const calcResultado = () => {
    let correctas = 0
    UNIQUE_CELLS.forEach(k => {
      const [r, c] = k.split(',').map(Number)
      if (inp[k] === GRID[r][c].answer) correctas++
    })
    return { correctas, total: UNIQUE_CELLS.size }
  }

  const verificar = () => {
    const res = calcResultado()
    const pctCorr = res.correctas / res.total
    const puntosCalc = Math.round(pctCorr * 90)
    setChecked(true)
    setResultado(res)
    if (pctCorr === 1) {
      sumarPuntos(puntosCalc)
      setPts(puntosCalc)
      setTimeout(() => setTerminado(true), 800)
    }
  }

  const terminar = () => {
    const res = calcResultado()
    const puntosCalc = Math.round((res.correctas / res.total) * 90)
    sumarPuntos(puntosCalc)
    setPts(puntosCalc)
    setResultado(res)
    setChecked(true)
    setRevelado(true)
    setTerminado(true)
  }

  const reset = () => {
    setInp({})
    setChecked(false)
    setResultado(null)
    setSelCell(null)
    setTerminado(false)
    setRevelado(false)
  }

  const aw = getActiveWord()
  const activePalabra = aw ? PALABRAS.find(p => p.num === aw.num && p.dir === aw.dir) : null
  const wordCells = aw ? getWordCells(aw.num, aw.dir) : []

  if (terminado) {
    const perfecta = resultado?.correctas === resultado?.total
    return (
      <div className="max-w-lg mx-auto py-6">
        {/* Encabezado resultado */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">{perfecta ? '🏆' : resultado?.correctas >= resultado?.total * 0.7 ? '👍' : '📚'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {perfecta ? '¡Crucigrama perfecto!' : '¡Buen intento!'}
          </h2>
          <p className="text-gray-500 text-sm">
            {resultado?.correctas} de {resultado?.total} letras correctas
          </p>
        </div>

        {/* Puntos */}
        <div className="bg-pibox-orange text-white rounded-2xl p-5 mb-6 text-center">
          <p className="text-4xl font-bold">+{pts}</p>
          <p className="text-sm opacity-80 mt-1">puntos ganados ({resultado?.correctas}/{resultado?.total} letras correctas)</p>
        </div>

        {/* Respuestas correctas */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">✅ Respuestas correctas</h3>
          <div className="grid grid-cols-2 gap-3">
            {PALABRAS.sort((a, b) => a.num - b.num).map(p => {
              const cells = Array.from({ length: p.word.length }, (_, i) => {
                const r = p.dir === 'H' ? p.row : p.row + i
                const c = p.dir === 'H' ? p.col + i : p.col
                return inp[`${r},${c}`]
              })
              const userWord = cells.join('')
              const correct = userWord === p.word
              return (
                <div key={`${p.num}${p.dir}`}
                  className={`p-3 rounded-xl border ${correct ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold ${correct ? 'text-green-600' : 'text-red-500'}`}>
                      {p.num}. {p.dir === 'H' ? '↔' : '↕'}
                    </span>
                    {correct
                      ? <span className="text-xs text-green-600">✓</span>
                      : <span className="text-xs text-red-500">✗</span>}
                  </div>
                  <p className="font-bold text-sm text-gray-800 tracking-widest">{p.word}</p>
                  {!correct && userWord.length > 0 && (
                    <p className="text-xs text-red-400 mt-0.5">Tu respuesta: {userWord || '—'}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={reset}
            className="flex-1 flex items-center justify-center gap-2 border-2 border-pibox-purple text-pibox-purple font-bold py-3 rounded-xl hover:bg-purple-50 transition-all text-sm">
            <RotateCcw size={15} /> Intentar de nuevo
          </button>
          <button onClick={onBack}
            className="flex-1 bg-pibox-purple text-white font-bold py-3 rounded-xl hover:bg-pibox-purple-dark transition-all text-sm">
            Volver al menú
          </button>
        </div>
      </div>
    )
  }

  const CELL = 32

  return (
    <div className="max-w-2xl mx-auto">
      {/* Pista activa */}
      <div className={`rounded-xl px-4 py-3 mb-4 min-h-[52px] transition-all ${activePalabra ? 'bg-pibox-purple/10 border border-pibox-purple/20' : 'bg-gray-50 border border-gray-100'}`}>
        {activePalabra ? (
          <>
            <span className="text-xs font-bold text-pibox-purple mr-2">
              {activePalabra.num}. {activePalabra.dir === 'H' ? 'Horizontal' : 'Vertical'}
            </span>
            <span className="text-sm text-gray-700">{activePalabra.clue}</span>
          </>
        ) : (
          <span className="text-sm text-gray-400">Toca una celda para ver la pista</span>
        )}
      </div>

      {/* Resultado verificación */}
      {checked && resultado && resultado.correctas < resultado.total && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-2 mb-3 text-sm text-orange-700 font-semibold">
          {resultado.correctas}/{resultado.total} letras correctas — ¡sigue intentando!
        </div>
      )}

      {/* Grid */}
      <div className="overflow-x-auto pb-2 -mx-2 px-2">
        <div style={{ display: 'inline-block', border: '2px solid #e5e7eb', borderRadius: 8 }}>
          {Array.from({ length: ROWS }, (_, r) => (
            <div key={r} style={{ display: 'flex' }}>
              {Array.from({ length: COLS }, (_, c) => {
                const cell = GRID[r][c]

                if (!cell.answer) {
                  return <div key={c} style={{ width: CELL, height: CELL, backgroundColor: '#111827', flexShrink: 0 }} />
                }

                const isInWord = wordCells.some(wc => wc.r === r && wc.c === c)
                const isSelected = selCell?.r === r && selCell?.c === c
                const hasInput = !!inp[key(r, c)]
                const isCorrect = checked && hasInput && inp[key(r, c)] === cell.answer
                const isWrong = checked && hasInput && inp[key(r, c)] !== cell.answer

                let bg = '#ffffff'
                let textColor = '#111827'
                let border = '1px solid #d1d5db'

                if (isSelected) { bg = '#7334CC'; textColor = '#fff'; border = '2px solid #7334CC' }
                else if (isCorrect) { bg = '#d1fae5'; textColor = '#065f46'; border = '1px solid #6ee7b7' }
                else if (isWrong) { bg = '#fee2e2'; textColor = '#991b1b'; border = '1px solid #fca5a5' }
                else if (isInWord) { bg = '#ede9fe'; border = '1px solid #c4b5fd' }

                return (
                  <div
                    key={c}
                    onClick={() => handleClick(r, c)}
                    style={{ width: CELL, height: CELL, position: 'relative', backgroundColor: bg, border, flexShrink: 0, cursor: 'pointer' }}
                  >
                    {cell.num && (
                      <span style={{
                        position: 'absolute', top: 1, left: 2, fontSize: 7, fontWeight: 800, lineHeight: 1,
                        color: isSelected ? 'rgba(255,255,255,0.8)' : '#6b7280', pointerEvents: 'none', zIndex: 1,
                      }}>
                        {cell.num}
                      </span>
                    )}
                    <input
                      ref={el => refs.current[key(r, c)] = el}
                      value={inp[key(r, c)] || ''}
                      onChange={e => handleChange(r, c, e.target.value)}
                      onKeyDown={e => handleKeyDown(r, c, e)}
                      onFocus={() => handleClick(r, c)}
                      maxLength={2}
                      style={{
                        width: '100%', height: '100%', border: 'none', outline: 'none',
                        backgroundColor: 'transparent', textAlign: 'center',
                        fontSize: 13, fontWeight: 800, textTransform: 'uppercase',
                        color: textColor,
                        paddingTop: cell.num ? 6 : 0,
                        cursor: 'pointer', caretColor: 'transparent',
                        WebkitUserSelect: 'none',
                      }}
                      readOnly={false}
                    />
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Botones acción */}
      <div className="flex gap-2 mt-4">
        <button onClick={verificar}
          className="flex-1 flex items-center justify-center gap-2 bg-pibox-purple text-white font-bold py-3 rounded-xl hover:bg-pibox-purple-dark transition-all text-sm">
          <CheckCircle size={16} /> Verificar
        </button>
        <button onClick={terminar}
          className="flex-1 flex items-center justify-center gap-2 bg-pibox-orange text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all text-sm">
          <Flag size={16} /> Terminar
        </button>
        <button onClick={reset}
          className="flex items-center gap-1.5 px-3 py-3 border-2 border-gray-200 rounded-xl text-gray-500 font-semibold hover:bg-gray-50 text-sm">
          <RotateCcw size={14} />
        </button>
      </div>

      {/* Pistas */}
      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">↔ Horizontal</h3>
          <div className="space-y-1.5">
            {PALABRAS.filter(p => p.dir === 'H').sort((a, b) => a.num - b.num).map(p => (
              <button key={p.num}
                onClick={() => { setSelCell({ r: p.row, c: p.col }); setSelDir('H'); focusCell(p.row, p.col) }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all
                  ${aw?.num === p.num && aw?.dir === 'H'
                    ? 'bg-pibox-purple text-white font-semibold'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'}`}>
                <span className="font-bold mr-1.5">{p.num}.</span>{p.clue}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">↕ Vertical</h3>
          <div className="space-y-1.5">
            {PALABRAS.filter(p => p.dir === 'V').sort((a, b) => a.num - b.num).map(p => (
              <button key={p.num}
                onClick={() => { setSelCell({ r: p.row, c: p.col }); setSelDir('V'); focusCell(p.row, p.col) }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all
                  ${aw?.num === p.num && aw?.dir === 'V'
                    ? 'bg-pibox-purple text-white font-semibold'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'}`}>
                <span className="font-bold mr-1.5">{p.num}.</span>{p.clue}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
