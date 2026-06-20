import { useState } from 'react'
import { useApp } from '../context/AppContext'

import { Zap } from 'lucide-react'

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

export default function Capsulas() {
  const { capsulas: CAPSULAS } = useApp()
  const [activa, setActiva] = useState(null)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">⚡ Cápsulas de Conocimiento</h1>
        <p className="text-gray-500 text-sm mt-1">Datos curiosos y estratégicos para dominar el mundo Pibox</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {CAPSULAS.map((cap, i) => (
          <button
            key={cap.id}
            onClick={() => setActiva(activa?.id === cap.id ? null : cap)}
            className="text-left group"
          >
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

      <div className="mt-8 bg-pibox-purple rounded-2xl p-6 text-white text-center">
        <Zap size={32} className="mx-auto mb-3 text-pibox-orange" />
        <h3 className="font-bold text-lg mb-2">¿Sabías que el conocimiento es poder de ventas?</h3>
        <p className="text-sm text-white/70 leading-relaxed">
          Los KAMs que dominan el portafolio completo cierran en promedio un 40% más de oportunidades.
          ¡Sigue aprendiendo!
        </p>
      </div>
    </div>
  )
}
