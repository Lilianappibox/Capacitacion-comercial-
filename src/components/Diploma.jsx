import { useEffect, useRef, useState } from 'react'
import { X, Download, Award } from 'lucide-react'

const MESES_ES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

function formatMes(mesKey) {
  const [year, month] = mesKey.split('-')
  return `${MESES_ES[parseInt(month) - 1]} ${year}`
}

function cargarImagen(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

async function dibujarDiploma(canvas, { nombre, mes, puntos, nivel, nivelEmoji, posicion }) {
  const ctx = canvas.getContext('2d')
  const W = canvas.width
  const H = canvas.height

  // Cargar logo blanco (para fondo púrpura)
  const logo = await cargarImagen('/logo-pibox-blanco.png')

  // Fondo blanco
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)

  // Borde exterior dorado
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 12
  ctx.strokeRect(18, 18, W - 36, H - 36)

  // Borde interior dorado fino
  ctx.strokeStyle = '#E8C96A'
  ctx.lineWidth = 3
  ctx.strokeRect(30, 30, W - 60, H - 60)

  // Header púrpura
  ctx.fillStyle = '#7334CC'
  ctx.fillRect(30, 30, W - 60, 140)

  // Logo oficial Pibox en header
  if (logo) {
    const logoH = 70
    const logoW = (logo.width / logo.height) * logoH
    ctx.drawImage(logo, W / 2 - logoW / 2, 38, logoW, logoH)
  } else {
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 52px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.fillText('pibox', W / 2, 108)
  }

  // Subtítulo header
  ctx.font = '18px Georgia, serif'
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.textAlign = 'center'
  ctx.fillText('Academia Comercial', W / 2, 148)

  // Título diploma
  ctx.fillStyle = '#7334CC'
  ctx.font = 'bold 34px Georgia, serif'
  ctx.fillText('DIPLOMA DE MÉRITO', W / 2, 220)

  // Línea decorativa
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(W / 2 - 220, 238)
  ctx.lineTo(W / 2 + 220, 238)
  ctx.stroke()

  // Texto "Se otorga el presente reconocimiento a"
  ctx.fillStyle = '#555555'
  ctx.font = 'italic 20px Georgia, serif'
  ctx.fillText('Se otorga el presente reconocimiento a', W / 2, 285)

  // Nombre del participante
  ctx.fillStyle = '#2D1560'
  ctx.font = 'bold 46px Georgia, serif'
  ctx.fillText(nombre, W / 2, 355)

  // Línea bajo el nombre
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(W / 2 - 280, 372)
  ctx.lineTo(W / 2 + 280, 372)
  ctx.stroke()

  // Descripción logro
  ctx.fillStyle = '#555555'
  ctx.font = '19px Georgia, serif'
  ctx.fillText('Por su destacada dedicación y esfuerzo durante', W / 2, 415)

  // Mes
  ctx.fillStyle = '#7334CC'
  ctx.font = 'bold 28px Georgia, serif'
  ctx.fillText(formatMes(mes), W / 2, 455)

  // Caja de puntos y nivel
  const boxX = W / 2 - 220
  const boxY = 485
  const boxW = 440
  const boxH = 80

  ctx.fillStyle = '#F5F0FF'
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 2
  roundRect(ctx, boxX, boxY, boxW, boxH, 12)
  ctx.fill()
  ctx.stroke()

  // Puntos acumulados
  ctx.fillStyle = '#E55A25'
  ctx.font = 'bold 36px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(`${puntos} puntos`, W / 2 - 90, boxY + 50)

  // Separador vertical
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(W / 2 + 10, boxY + 15)
  ctx.lineTo(W / 2 + 10, boxY + boxH - 15)
  ctx.stroke()

  // Nivel
  ctx.fillStyle = '#7334CC'
  ctx.font = 'bold 22px Georgia, serif'
  ctx.fillText(`${nivelEmoji} ${nivel}`, W / 2 + 110, boxY + 34)
  ctx.font = '15px Georgia, serif'
  ctx.fillStyle = '#888888'
  ctx.fillText('nivel alcanzado', W / 2 + 110, boxY + 58)

  // Posición si top 3
  if (posicion <= 3) {
    const medallas = ['🥇 1er lugar', '🥈 2do lugar', '🥉 3er lugar']
    ctx.fillStyle = '#C9A84C'
    ctx.font = 'bold 20px Georgia, serif'
    ctx.fillText(medallas[posicion - 1], W / 2, 600)
  }

  // Firma
  ctx.strokeStyle = '#C9A84C'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(W / 2 - 120, posicion <= 3 ? 650 : 620)
  ctx.lineTo(W / 2 + 120, posicion <= 3 ? 650 : 620)
  ctx.stroke()

  ctx.fillStyle = '#555555'
  ctx.font = '16px Georgia, serif'
  ctx.fillText('Liliana Peña · Directora Comercial', W / 2, posicion <= 3 ? 672 : 642)
  ctx.fillStyle = '#7334CC'
  ctx.font = 'italic 14px Georgia, serif'
  ctx.fillText('Pibox Colombia', W / 2, posicion <= 3 ? 692 : 662)

  // Estrella decorativa izquierda y derecha
  dibujarEstrella(ctx, 80, posicion <= 3 ? 600 : 570, 28, '#C9A84C')
  dibujarEstrella(ctx, W - 80, posicion <= 3 ? 600 : 570, 28, '#C9A84C')

  // Footer
  ctx.fillStyle = '#7334CC'
  ctx.fillRect(30, H - 60, W - 60, 30)
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.font = '13px Georgia, serif'
  ctx.fillText('pibox.app · Academia Comercial', W / 2, H - 39)
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function dibujarEstrella(ctx, cx, cy, r, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  for (let i = 0; i < 5; i++) {
    const ang = (i * 4 * Math.PI) / 5 - Math.PI / 2
    const angInner = ang + (2 * Math.PI) / 10
    if (i === 0) ctx.moveTo(cx + r * Math.cos(ang), cy + r * Math.sin(ang))
    else ctx.lineTo(cx + r * Math.cos(ang), cy + r * Math.sin(ang))
    ctx.lineTo(cx + (r * 0.4) * Math.cos(angInner), cy + (r * 0.4) * Math.sin(angInner))
  }
  ctx.closePath()
  ctx.fill()
}

export default function ModalDiploma({ usuario, mes, puntos, nivel, nivelEmoji, posicion, onClose }) {
  const canvasRef = useRef(null)
  const [listo, setListo] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    dibujarDiploma(canvas, { nombre: usuario, mes, puntos, nivel, nivelEmoji, posicion })
      .then(() => setListo(true))
  }, [])

  const descargar = () => {
    const canvas = canvasRef.current
    const link = document.createElement('a')
    link.download = `diploma-${usuario.replace(/ /g, '-')}-${mes}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header modal */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Award size={20} className="text-yellow-500" />
            <p className="font-bold text-gray-800">Diploma de {usuario}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Canvas preview */}
        <div className="p-4 bg-gray-50 overflow-auto max-h-[65vh] flex justify-center">
          <canvas
            ref={canvasRef}
            width={800}
            height={posicion <= 3 ? 740 : 710}
            className="rounded-lg shadow-md max-w-full"
            style={{ maxWidth: '100%' }}
          />
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-xl">
            Cerrar
          </button>
          <button
            onClick={descargar}
            disabled={!listo}
            className="flex items-center gap-2 bg-pibox-purple text-white font-bold px-5 py-2 rounded-xl hover:bg-pibox-purple-dark transition-all disabled:opacity-50"
          >
            <Download size={16} /> Descargar PNG
          </button>
        </div>
      </div>
    </div>
  )
}
