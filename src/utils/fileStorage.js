const DB_NAME = 'pibox-files'
const STORE = 'archivos'
const VERSION = 1

function abrirDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, VERSION)
    req.onupgradeneeded = e => e.target.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = e => resolve(e.target.result)
    req.onerror = e => reject(e.target.error)
  })
}

export async function guardarArchivo(id, dataUrl, fileName) {
  const db = await abrirDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put({ id, dataUrl, fileName })
    tx.oncomplete = resolve
    tx.onerror = e => reject(e.target.error)
  })
}

export async function obtenerArchivo(id) {
  const db = await abrirDB()
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(id)
    req.onsuccess = e => resolve(e.target.result || null)
    req.onerror = e => reject(e.target.error)
  })
}

export async function eliminarArchivo(id) {
  const db = await abrirDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).delete(id)
    tx.oncomplete = resolve
    tx.onerror = e => reject(e.target.error)
  })
}
