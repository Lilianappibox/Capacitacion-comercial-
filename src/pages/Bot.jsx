import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { Send, Bot, User } from 'lucide-react'

function buildKB(MODULES, GUIONES) { return [
  ...MODULES.map(m => ({ pregunta: [m.titulo.toLowerCase(), m.id], respuesta: `**${m.titulo} ${m.emoji}**\n\n${m.descripcion}\n\n${m.detalle.split('\n').slice(0, 8).join('\n')}` })),
  ...GUIONES.map(g => ({ pregunta: [g.titulo.toLowerCase()], respuesta: `**${g.titulo}**\n\n${g.contenido}` })),
  {
    pregunta: ['precio', 'tarifa', 'costo', 'cuánto', 'valor'],
    respuesta: `Las tarifas de Pibox varían según el servicio, ciudad y volumen. Para obtener tarifas personalizadas debes contactar a tu KAM asignado o revisar el **Tarifario 2026** en la Biblioteca de recursos.\n\nGeneralmente los factores que afectan el precio son:\n• Tipo de servicio (On Demand, Programado, Storage, Rent B2B)\n• Ciudad de operación\n• Volumen mensual de envíos\n• Distancia de las entregas`,
  },
  {
    pregunta: ['registro', 'registrar', 'crear cuenta', 'cómo registro'],
    respuesta: `Para registrar tu empresa en Pibox:\n\n1. Ve a **pibox.app**\n2. Clic en **"Portal Clientes"** → **"Regístrate"**\n3. Datos personales: nombre, correo, teléfono, contraseña\n4. Datos empresa: país, nombre, NIT, tipo de empresa\n5. Acepta términos y condiciones\n\n¡Listo! Tu cuenta queda activa inmediatamente.`,
  },
  {
    pregunta: ['documento', 'requisito', 'rut', 'cámara de comercio', 'nit'],
    respuesta: `Los documentos obligatorios para el registro empresarial son:\n\n• **RUT** (Registro Único Tributario)\n• **Cédula** del representante legal\n• **Certificado de existencia** y representación legal (Cámara de Comercio)\n\nPara acceder a crédito también necesitas:\n• Estado financiero del último año\n• Declaración de impuestos\n• Facturación mínima de $500.000`,
  },
  {
    pregunta: ['crédito', 'cupo', 'pago', 'facturación'],
    respuesta: `Para acceder al cupo de crédito en Pibox:\n\n• Facturación mínima requerida: **$500.000**\n• Documentos adicionales: estado financiero + declaración de impuestos\n• El equipo financiero revisa y aprueba en pocos días\n\nEstados de aprobación: Aprobada ✅ | Pendiente por actualizar | Rechazada ❌ | En revisión 🔄`,
  },
  {
    pregunta: ['on demand', 'exprés', 'express', 'urgente'],
    respuesta: `**Pibox On Demand ⚡**\n\nServicio de mensajería exprés que usa georreferenciación e IA para asignar al driver más cercano en tiempo real.\n\n• Disponible en múltiples ciudades de Colombia\n• Pago máximo por el conductor al recoger: **$200.000**\n• Trazabilidad en tiempo real\n• Evidencia fotográfica de entrega\n• Para moto o vehículo de carga`,
  },
  {
    pregunta: ['programado', 'horas', 'rutas', 'reserva'],
    respuesta: `**Pibox Programado 🗓️**\n\nDos modalidades:\n\n**Bloque de Horas:**\n• De 4 a 12 horas\n• Conductor dedicado durante ese tiempo\n• Servicios hijos asignables durante la reserva\n\n**Rutas:**\n• Múltiples paradas en una ruta optimizada\n• Usa el template para cargar masivamente\n• Reduce kilómetros y tiempo vs rutas manuales`,
  },
  {
    pregunta: ['storage', 'bodega', 'almacenamiento', 'warehouse'],
    respuesta: `**Pibox Storage 📦**\n\nWarehouses estratégicos para:\n• Almacenamiento de inventario\n• Cross-docking (transferencia rápida sin almacenamiento prolongado)\n• Distribución hacia puntos de entrega final\n\nIdeal para ecommerce con alto volumen o empresas que necesitan presencia en múltiples ciudades.`,
  },
  {
    pregunta: ['rent', 'conductor dedicado', 'exclusivo', 'b2b'],
    respuesta: `**Pibox Rent B2B 🛵**\n\nConductor dedicado exclusivamente a tu empresa:\n• Disponibilidad durante el horario acordado\n• Moto o vehículo de carga según necesidad\n• Reporte de actividad y desempeño\n• Ideal para alto volumen de envíos diarios\n\nDiferencia clave: On Demand paga por servicio, Rent B2B paga por tiempo.`,
  },
  {
    pregunta: ['pqr', 'queja', 'reclamo', 'novedad', 'problema'],
    respuesta: `**Para crear una PQR:**\n\n1. Ve a **Reportes → Consulta de servicios**\n2. Busca el servicio afectado\n3. Al final de la tabla, clic en **"PQR"**\n4. Selecciona el tipo de solicitud\n5. Describe brevemente el caso\n6. Adjunta en PDF: carta de reclamación + factura + certificación bancaria\n\nSeguimiento: Menú izquierdo → **"PQRs"**`,
  },
  {
    pregunta: ['mercado libre', 'flex', 'mercado envíos', 'integración'],
    respuesta: `**Integración Mercado Envíos (FLEX):**\n\n1. Menú → **"Integraciones"** → busca Mercado Envíos → **"Activar"**\n2. Inicia sesión en Mercado Libre\n3. Escanea el QR si tienes verificación en dos pasos\n4. De vuelta en Pibox: clic en **"Sincronizar ventas"**\n\n¡Listo! Tus ventas de Mercado Libre aparecen automáticamente en Pibox.`,
  },
  {
    pregunta: ['chatbot', 'soporte', 'ayuda', 'chat'],
    respuesta: `**Chatbot de soporte Pibox:**\n\nÍcono en la esquina inferior derecha del portal.\n\n3 secciones:\n• 💼 **Soporte comercial**: Facturación, créditos, recargas\n• ❓ **Preguntas frecuentes**: Procesos paso a paso\n• 🔧 **Soporte operativo**: Consultar/modificar servicios por Booking ID, pedido, fecha o ciudad`,
  },
  {
    pregunta: ['seguridad', 'restricción', 'límite', 'código de entrega'],
    respuesta: `**Configuraciones de seguridad (Rol Administrador):**\n\nDesde **Configuraciones → Seguridad**:\n• Restringir horarios de solicitud de servicios\n• Limitar distancia máxima de entrega\n• Definir límite máximo de costo por servicio\n• Establecer rango de cierre hasta **500 metros** del punto de entrega\n• Activar código de recogida y entrega (contactar asesor comercial)`,
  },
  {
    pregunta: ['cobertura', 'ciudades', 'dónde opera', 'disponible'],
    respuesta: `Pibox opera en las principales ciudades de Colombia. La cobertura exacta depende del servicio:\n\n• **On Demand**: Ciudades principales con alta densidad de drivers\n• **Programado/Rutas**: Ciudades con operación logística establecida\n• **Storage**: Bodegas en ubicaciones estratégicas\n\nConsulta a tu KAM la cobertura específica para tu ciudad.`,
  },
]}

function buscarRespuesta(texto, kb) {
  const lower = texto.toLowerCase()
  const palabras = lower.split(/\s+/)
  let mejorMatch = null
  let mejorScore = 0
  for (const item of kb) {
    const keywords = item.pregunta
    let score = 0
    for (const kw of keywords) {
      if (lower.includes(kw)) score += 2
      else if (palabras.some(p => p.includes(kw) || kw.includes(p))) score += 1
    }
    if (score > mejorScore) { mejorScore = score; mejorMatch = item }
  }
  if (mejorScore > 0) return mejorMatch.respuesta
  return `No tengo información específica sobre eso. Puedo ayudarte con preguntas sobre:\n\n• Servicios Pibox (On Demand, Programado, Storage, Rent B2B, Picarga)\n• Registro y documentos de empresa\n• Procesos del portal (PQR, seguimiento, rutas)\n• Integraciones (Mercado Flex)\n• Créditos y tarifas\n\n¿Sobre qué tema quieres saber más? 😊`
}

function formatearMensaje(texto) {
  return texto.split('\n').map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-bold text-gray-800 mb-1">{line.replace(/\*\*/g, '')}</p>
    }
    if (line.startsWith('• ')) {
      return <p key={i} className="text-sm ml-3 mb-0.5">• {line.slice(2)}</p>
    }
    if (/^\d+\./.test(line)) {
      return <p key={i} className="text-sm ml-3 mb-0.5">{line}</p>
    }
    if (line.trim() === '') return <div key={i} className="h-1" />
    return <p key={i} className="text-sm mb-0.5">{line}</p>
  })
}

const SUGERENCIAS = [
  '¿Cómo registro una empresa?', '¿Qué es On Demand?', '¿Cómo crear una PQR?',
  '¿Qué documentos necesito?', '¿Cómo funciona Storage?', '¿Qué es Rent B2B?',
]

export default function BotPage() {
  const { modulos: MODULES, guiones: GUIONES } = useApp()
  const kb = buildKB(MODULES, GUIONES)
  const [mensajes, setMensajes] = useState([
    {
      rol: 'bot',
      texto: `¡Hola! 👋 Soy **PiBot**, tu asistente de conocimiento Pibox.\n\nPuedo responder preguntas sobre nuestros servicios, procesos del portal, registro de empresas, documentación y mucho más.\n\n¿En qué te puedo ayudar hoy?`,
    },
  ])
  const [input, setInput] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  const enviar = (texto = input) => {
    const msg = texto.trim()
    if (!msg) return
    const respuesta = buscarRespuesta(msg, kb)
    setMensajes(m => [
      ...m,
      { rol: 'user', texto: msg },
      { rol: 'bot', texto: respuesta },
    ])
    setInput('')
  }

  return (
    <div className="flex flex-col h-full max-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3 shadow-sm">
        <div className="w-10 h-10 bg-pibox-purple rounded-full flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <p className="font-bold text-gray-800">PiBot</p>
          <p className="text-xs text-green-500 font-medium">● En línea</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto px-4 py-4 space-y-4">
        {mensajes.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.rol === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
              ${m.rol === 'bot' ? 'bg-pibox-purple' : 'bg-pibox-orange'}`}>
              {m.rol === 'bot' ? <Bot size={16} className="text-white" /> : <User size={16} className="text-white" />}
            </div>
            <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-3 shadow-sm
              ${m.rol === 'bot' ? 'bg-white text-gray-700 rounded-tl-sm' : 'bg-pibox-orange text-white rounded-tr-sm'}`}>
              {m.rol === 'bot' ? formatearMensaje(m.texto) : <p className="text-sm">{m.texto}</p>}
            </div>
          </div>
        ))}
        <div ref={ref} />
      </div>

      {/* Sugerencias */}
      {mensajes.length <= 2 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-gray-400 mb-2 font-medium">Preguntas frecuentes:</p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS.map(s => (
              <button
                key={s}
                onClick={() => enviar(s)}
                className="text-xs bg-gray-100 hover:bg-pibox-orange hover:text-white text-gray-600 px-3 py-1.5 rounded-full transition-all font-medium"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-4">
        <form onSubmit={e => { e.preventDefault(); enviar() }} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Pregúntame sobre Pibox..."
            className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-pibox-orange transition-colors"
          />
          <button
            type="submit"
            className="bg-pibox-orange text-white p-2.5 rounded-xl hover:bg-pibox-orange-dark transition-all"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  )
}
