import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'

export default function Login() {
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [verPassword, setVerPassword] = useState(false)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim()) { setError('Ingresa tu correo electrónico'); return }
    if (!password) { setError('Ingresa tu contraseña'); return }
    setCargando(true)
    await new Promise(r => setTimeout(r, 500))
    const result = login(email.trim(), password)
    if (!result.ok) setError(result.error)
    setCargando(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pibox-purple via-pibox-purple-dark to-pibox-dark flex items-center justify-center p-4">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-pibox-orange/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-pibox-purple-light/20 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="mb-4 flex justify-center">
            <img src="/logo-pibox-blanco.png" alt="Pibox" className="h-16 drop-shadow-2xl" />
          </div>
          <p className="text-white/60 text-sm mt-1">Academia Comercial</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="h-px w-12 bg-white/20" />
            <p className="text-pibox-orange text-xs font-semibold tracking-wider uppercase">
              🚀 Entrena · Aprende · Vende Más
            </p>
            <span className="h-px w-12 bg-white/20" />
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-1">Bienvenido/a</h2>
          <p className="text-sm text-gray-400 mb-6">Ingresa con tu correo Pibox</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1.5">Correo electrónico</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="tu@pibox.app"
                  autoComplete="email"
                  className="w-full border-2 border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-pibox-orange transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1.5">Contraseña</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={verPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full border-2 border-gray-200 rounded-xl pl-10 pr-11 py-3 text-gray-800 text-sm focus:outline-none focus:border-pibox-orange transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setVerPassword(v => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {verPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 slide-up">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={cargando}
              className="w-full bg-pibox-orange hover:bg-pibox-orange-dark text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-pibox-orange/30 text-base disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {cargando ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Ingresando...
                </span>
              ) : 'Ingresar a la Academia →'}
            </button>
          </form>

          {/* Roles info */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center mb-3">Roles disponibles en la plataforma</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-3 text-center">
                <p className="text-lg mb-1">⚙️</p>
                <p className="text-xs font-bold text-yellow-700">Administrador</p>
                <p className="text-xs text-gray-400 mt-0.5">Gestión completa</p>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 text-center">
                <p className="text-lg mb-1">🎯</p>
                <p className="text-xs font-bold text-pibox-purple">KAM</p>
                <p className="text-xs text-gray-400 mt-0.5">Capacitación y juegos</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">
          Digital Platforms Colombia · Pibox 2026
        </p>
      </div>
    </div>
  )
}
