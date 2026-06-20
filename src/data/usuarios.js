export const HEROES = [
  { id: 'flash',      emoji: '⚡', nombre: 'Flash',       color: '#E55A25', bg: '#FFF3EE', genero: 'M' },
  { id: 'capitan',    emoji: '🦸‍♂️', nombre: 'Capitán',    color: '#185FA5', bg: '#E6F1FB', genero: 'M' },
  { id: 'spider',     emoji: '🕷️', nombre: 'Spider',      color: '#3B6D11', bg: '#EAF3DE', genero: 'M' },
  { id: 'iron',       emoji: '🤖', nombre: 'Iron',        color: '#993C1D', bg: '#FAECE7', genero: 'M' },
  { id: 'darkknight', emoji: '🦇', nombre: 'Dark Knight', color: '#FFFFFF', bg: '#1A0A3B', genero: 'M' },
  { id: 'wonder',     emoji: '🦸‍♀️', nombre: 'Wonder',     color: '#993556', bg: '#FBEAF0', genero: 'F' },
  { id: 'catwoman',   emoji: '🐱', nombre: 'Catwoman',   color: '#5F5E5A', bg: '#F1EFE8', genero: 'F' },
  { id: 'widow',      emoji: '🕸️', nombre: 'Black Widow', color: '#A32D2D', bg: '#FCEBEB', genero: 'F' },
  { id: 'scarlet',    emoji: '🔮', nombre: 'Scarlet',    color: '#534AB7', bg: '#EEEDFE', genero: 'F' },
  { id: 'aqua',       emoji: '🌊', nombre: 'Aqua',       color: '#0F6E56', bg: '#E1F5EE', genero: 'F' },
]

export const getHero = (id) => HEROES.find(h => h.id === id) || HEROES[0]

export const USUARIOS_INICIALES = [
  {
    id: 1,
    email: 'lpena@pibox.app',
    nombre: 'Luis Peña',
    password: 'pibox2026',
    rol: 'admin',
    activo: true,
    avatar: 'flash',
    cargo: 'Director Comercial',
  },
  {
    id: 2,
    email: 'jgiron@pibox.app',
    nombre: 'J. Girón',
    password: 'pibox2026',
    rol: 'kam',
    activo: true,
    avatar: 'capitan',
    cargo: 'Key Account Manager',
  },
  {
    id: 3,
    email: 'jrojas@pibox.app',
    nombre: 'Juliana Rojas',
    password: 'pibox2026',
    rol: 'kam',
    activo: true,
    avatar: 'wonder',
    cargo: 'Key Account Manager',
  },
]

export const ROL_LABELS = {
  admin: { label: 'Administrador', color: 'bg-yellow-100 text-yellow-800', icon: '⚙️' },
  kam: { label: 'KAM', color: 'bg-purple-100 text-purple-800', icon: '🎯' },
}
