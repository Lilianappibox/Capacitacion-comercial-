import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ROL_LABELS, HEROES, getHero } from '../data/usuarios'
import { UserPlus, Pencil, Trash2, KeyRound, Check, X, ShieldCheck, User } from 'lucide-react'

function HeroAvatar({ avatarId, size = 'md' }) {
  const hero = getHero(avatarId)
  const sz = size === 'lg' ? 'w-14 h-14 text-2xl' : size === 'sm' ? 'w-8 h-8 text-base' : 'w-10 h-10 text-lg'
  return (
    <div className={`${sz} rounded-full flex items-center justify-center flex-shrink-0`}
      style={{ background: hero.bg }}>
      <span style={{ lineHeight: 1 }}>{hero.emoji}</span>
    </div>
  )
}

function Badge({ rol }) {
  const { label, color, icon } = ROL_LABELS[rol] || ROL_LABELS.kam
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${color}`}>
      {icon} {label}
    </span>
  )
}

function ModalUsuario({ usuario, onClose, onGuardar }) {
  const [form, setForm] = useState(usuario || { nombre: '', email: '', password: 'pibox2026', rol: 'kam', cargo: 'Key Account Manager', activo: true, avatar: 'flash' })
  const [error, setError] = useState('')

  const handleGuardar = () => {
    if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return }
    if (!form.email.trim() || !form.email.includes('@')) { setError('Ingresa un correo válido'); return }
    if (!form.password || form.password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return }
    onGuardar(form)
  }

  const esEdicion = !!usuario

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pibox-purple/10 rounded-xl flex items-center justify-center">
              <UserPlus size={18} className="text-pibox-purple" />
            </div>
            <h2 className="font-bold text-gray-800 text-lg">{esEdicion ? 'Editar usuario' : 'Nuevo usuario'}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Nombre completo *</label>
              <input
                value={form.nombre}
                onChange={e => setForm({ ...form, nombre: e.target.value })}
                placeholder="Ej: María García"
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Correo electrónico *</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="usuario@pibox.app"
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Contraseña *</label>
              <input
                type="text"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Mín. 6 caracteres"
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Rol *</label>
              <select
                value={form.rol}
                onChange={e => setForm({ ...form, rol: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
              >
                <option value="kam">🎯 KAM</option>
                <option value="admin">⚙️ Administrador</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Cargo</label>
              <input
                value={form.cargo}
                onChange={e => setForm({ ...form, cargo: e.target.value })}
                placeholder="Ej: Key Account Manager"
                className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange"
              />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-semibold text-gray-500 mb-2 block">Avatar superhéroe</label>
              <div className="grid grid-cols-5 gap-2">
                {HEROES.map(h => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setForm({ ...form, avatar: h.id })}
                    title={h.nombre}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all
                      ${form.avatar === h.id ? 'border-pibox-orange shadow-sm' : 'border-gray-100 hover:border-gray-300'}`}
                  >
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg" style={{ background: h.bg }}>
                      {h.emoji}
                    </div>
                    <span className="text-xs text-gray-500 truncate w-full text-center">{h.nombre}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="col-span-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setForm({ ...form, activo: !form.activo })}
                className={`w-10 h-6 rounded-full transition-all ${form.activo ? 'bg-green-400' : 'bg-gray-300'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mx-0.5 ${form.activo ? 'translate-x-4' : ''}`} />
              </button>
              <span className="text-sm text-gray-600">Usuario {form.activo ? 'activo' : 'inactivo'}</span>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-3 py-2 rounded-lg">{error}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm">
              Cancelar
            </button>
            <button onClick={handleGuardar} className="flex-1 bg-pibox-orange text-white font-bold py-2.5 rounded-xl hover:bg-pibox-orange-dark transition-all text-sm">
              {esEdicion ? 'Guardar cambios' : 'Crear usuario'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ModalPassword({ usuario, onClose, onGuardar }) {
  const [pass, setPass] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const handleGuardar = () => {
    if (pass.length < 6) { setError('Mínimo 6 caracteres'); return }
    if (pass !== confirm) { setError('Las contraseñas no coinciden'); return }
    onGuardar(pass)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound size={18} className="text-pibox-purple" />
            <h3 className="font-bold text-gray-800">Cambiar contraseña</h3>
          </div>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-3">
          <p className="text-sm text-gray-500">Usuario: <strong>{usuario.nombre}</strong></p>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">Nueva contraseña</label>
            <input type="text" value={pass} onChange={e => setPass(e.target.value)} placeholder="Mín. 6 caracteres"
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">Confirmar contraseña</label>
            <input type="text" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repite la contraseña"
              className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-pibox-orange" />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">Cancelar</button>
            <button onClick={handleGuardar} className="flex-1 bg-pibox-purple text-white font-bold py-2.5 rounded-xl text-sm hover:bg-pibox-purple-dark transition-all">Actualizar</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Usuarios() {
  const { usuarios, agregarUsuario, editarUsuario, eliminarUsuario, cambiarPassword, usuario: yo } = useApp()
  const [modalUsuario, setModalUsuario] = useState(null)
  const [modalPassword, setModalPassword] = useState(null)
  const [confirmarEliminar, setConfirmarEliminar] = useState(null)
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleGuardarUsuario = (form) => {
    if (modalUsuario === 'nuevo') {
      agregarUsuario({ ...form, avatar: form.avatar || 'flash' })
      showToast(`✅ Usuario ${form.nombre} creado`)
    } else {
      editarUsuario(modalUsuario.id, form)
      showToast(`✅ Usuario actualizado`)
    }
    setModalUsuario(null)
  }

  const handleCambiarPassword = (nuevaPass) => {
    cambiarPassword(modalPassword.id, nuevaPass)
    setModalPassword(null)
    showToast('✅ Contraseña actualizada')
  }

  const handleEliminar = (u) => {
    if (u.id === yo?.id) { showToast('❌ No puedes eliminar tu propio usuario'); return }
    setConfirmarEliminar(u)
  }

  const confirmarEliminacion = () => {
    eliminarUsuario(confirmarEliminar.id)
    setConfirmarEliminar(null)
    showToast('🗑️ Usuario eliminado')
  }

  const adminCount = usuarios.filter(u => u.rol === 'admin').length
  const kamCount = usuarios.filter(u => u.rol === 'kam').length
  const activosCount = usuarios.filter(u => u.activo).length

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-gray-800 text-white px-5 py-3 rounded-xl shadow-lg font-semibold slide-up text-sm">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">👥 Gestión de Usuarios</h1>
          <p className="text-gray-500 text-sm mt-1">Administra los accesos a la Academia Comercial Pibox</p>
        </div>
        <button
          onClick={() => setModalUsuario('nuevo')}
          className="flex items-center gap-2 bg-pibox-orange text-white font-bold px-4 py-2.5 rounded-xl hover:bg-pibox-orange-dark transition-all shadow-sm text-sm"
        >
          <UserPlus size={16} /> Nuevo usuario
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total usuarios', valor: usuarios.length, icon: User, color: 'text-pibox-purple', bg: 'bg-purple-50' },
          { label: 'Administradores', valor: adminCount, icon: ShieldCheck, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'KAMs activos', valor: activosCount, icon: User, color: 'text-green-600', bg: 'bg-green-50' },
        ].map(({ label, valor, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center mb-2`}>
              <Icon size={18} className={color} />
            </div>
            <p className={`text-2xl font-bold ${color}`}>{valor}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabla de usuarios */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-800">Usuarios registrados</h2>
          <span className="text-sm text-gray-400">{usuarios.length} usuarios</span>
        </div>

        <div className="divide-y divide-gray-50">
          {usuarios.map(u => (
            <div key={u.id} className={`flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors ${!u.activo ? 'opacity-50' : ''}`}>
              {/* Avatar */}
              <HeroAvatar avatarId={u.avatar} />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-gray-800 text-sm">{u.nombre}</p>
                  {u.id === yo?.id && (
                    <span className="text-xs bg-pibox-orange/10 text-pibox-orange px-2 py-0.5 rounded-full font-medium">Tú</span>
                  )}
                  {!u.activo && <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Inactivo</span>}
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{u.email}</p>
                <p className="text-xs text-gray-400">{u.cargo}</p>
              </div>

              {/* Rol */}
              <div className="hidden sm:block">
                <Badge rol={u.rol} />
              </div>

              {/* Acciones */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => setModalPassword(u)}
                  title="Cambiar contraseña"
                  className="p-2 hover:bg-purple-50 rounded-lg transition-colors group"
                >
                  <KeyRound size={16} className="text-gray-400 group-hover:text-pibox-purple" />
                </button>
                <button
                  onClick={() => setModalUsuario(u)}
                  title="Editar usuario"
                  className="p-2 hover:bg-orange-50 rounded-lg transition-colors group"
                >
                  <Pencil size={16} className="text-gray-400 group-hover:text-pibox-orange" />
                </button>
                <button
                  onClick={() => handleEliminar(u)}
                  title="Eliminar usuario"
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                  disabled={u.id === yo?.id}
                >
                  <Trash2 size={16} className="text-gray-400 group-hover:text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info de contraseñas */}
      <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-xs text-blue-700 font-semibold mb-1">🔐 Contraseña por defecto</p>
        <p className="text-xs text-blue-600">Los nuevos usuarios se crean con la contraseña que ingreses en el formulario. Se recomienda usar <strong>pibox2026</strong> como contraseña inicial y pedirle al usuario que la cambie desde el panel de administración.</p>
      </div>

      {/* Modals */}
      {modalUsuario && (
        <ModalUsuario
          usuario={modalUsuario === 'nuevo' ? null : modalUsuario}
          onClose={() => setModalUsuario(null)}
          onGuardar={handleGuardarUsuario}
        />
      )}

      {modalPassword && (
        <ModalPassword
          usuario={modalPassword}
          onClose={() => setModalPassword(null)}
          onGuardar={handleCambiarPassword}
        />
      )}

      {confirmarEliminar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <h3 className="font-bold text-gray-800 text-lg mb-2">¿Eliminar usuario?</h3>
            <p className="text-sm text-gray-500 mb-5">
              Estás a punto de eliminar a <strong>{confirmarEliminar.nombre}</strong> ({confirmarEliminar.email}). Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmarEliminar(null)} className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm">
                Cancelar
              </button>
              <button onClick={confirmarEliminacion} className="flex-1 bg-red-500 text-white font-bold py-2.5 rounded-xl text-sm hover:bg-red-600 transition-all">
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
