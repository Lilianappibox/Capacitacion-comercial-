import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Mail, Phone, AlertTriangle, Copy, Check } from 'lucide-react'

function copyToClipboard(text) {
  navigator.clipboard?.writeText(text)
}

function EmailCard({ email }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    copyToClipboard(`Asunto: ${email.asunto}\n\n${email.cuerpo}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors">
        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <Mail size={18} className="text-blue-500" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 text-sm">{email.titulo}</h3>
          <p className="text-xs text-gray-400 mt-0.5 truncate">Asunto: {email.asunto}</p>
        </div>
        <span className="text-gray-400 text-lg">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="px-5 pb-5 slide-up">
          <div className="bg-gray-50 rounded-xl p-3 mb-3">
            <p className="text-xs text-gray-500 font-semibold mb-1">ASUNTO:</p>
            <p className="text-sm font-medium text-gray-700">{email.asunto}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs text-gray-500 font-semibold mb-2">CUERPO:</p>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{email.cuerpo}</pre>
          </div>
          <button
            onClick={handleCopy}
            className={`mt-3 flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all
              ${copied ? 'bg-green-100 text-green-700' : 'bg-pibox-orange/10 text-pibox-orange hover:bg-pibox-orange/20'}`}
          >
            {copied ? <><Check size={16} /> ¡Copiado!</> : <><Copy size={16} /> Copiar email</>}
          </button>
        </div>
      )}
    </div>
  )
}

function PitchCard({ pitch }) {
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)
  const handleCopy = () => {
    copyToClipboard(pitch.guion)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors">
        <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
          <Phone size={18} className="text-green-500" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 text-sm">{pitch.titulo}</h3>
          <p className="text-xs text-gray-400 mt-0.5">⏱ {pitch.duracion}</p>
        </div>
        <span className="text-gray-400 text-lg">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="px-5 pb-5 slide-up">
          <div className="bg-green-50 rounded-xl p-4">
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">{pitch.guion}</pre>
          </div>
          <button
            onClick={handleCopy}
            className={`mt-3 flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all
              ${copied ? 'bg-green-100 text-green-700' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}
          >
            {copied ? <><Check size={16} /> ¡Copiado!</> : <><Copy size={16} /> Copiar guión</>}
          </button>
        </div>
      )}
    </div>
  )
}

export default function Herramientas() {
  const { herramientas } = useApp()
  const [tab, setTab] = useState('emails')
  const { emails, pitches, objeciones } = herramientas

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🛠️ Herramientas Comerciales</h1>
        <p className="text-gray-500 text-sm mt-1">Plantillas de correos, guiones de llamadas y manejo de objeciones</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {[
          { id: 'emails', label: '✉️ Correos', count: emails.length },
          { id: 'pitches', label: '📞 Pitches', count: pitches.length },
          { id: 'objeciones', label: '🎯 Objeciones', count: objeciones.length },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all
              ${tab === t.id ? 'bg-white text-pibox-purple shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t.label} <span className="text-xs opacity-60">({t.count})</span>
          </button>
        ))}
      </div>

      {tab === 'emails' && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            💡 Personaliza los campos entre <strong>[corchetes]</strong> antes de enviar. Haz clic para expandir y copiar.
          </p>
          {emails.map(e => <EmailCard key={e.id} email={e} />)}
        </div>
      )}

      {tab === 'pitches' && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
            📞 Guiones para llamadas en frío, presentaciones y cierres. Practica en voz alta antes de usarlos.
          </p>
          {pitches.map(p => <PitchCard key={p.id} pitch={p} />)}
        </div>
      )}

      {tab === 'objeciones' && (
        <div className="space-y-4">
          <p className="text-sm text-gray-500 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
            🎯 Respuestas probadas para las objeciones más comunes. El secreto: empatizar primero, luego reencuadrar.
          </p>
          {objeciones.map((o, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle size={18} className="text-pibox-orange flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-pibox-orange font-bold uppercase tracking-wider mb-1">Objeción del cliente</p>
                  <p className="font-semibold text-gray-800 text-sm">"{o.objecion}"</p>
                </div>
              </div>
              <div className="bg-pibox-purple/5 border border-pibox-purple/10 rounded-xl p-4">
                <p className="text-xs text-pibox-purple font-bold uppercase tracking-wider mb-2">Tu respuesta</p>
                <p className="text-sm text-gray-700 leading-relaxed">{o.respuesta}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
