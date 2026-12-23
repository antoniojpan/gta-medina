// Registro de paquetes de contenido. En la compilación modular cada paquete es
// un chunk que se descarga al usarse; en Medina.html se carga desde el propio
// archivo y en las pruebas se registra de forma síncrona desde testhead.
const registry = new Map()

export function registerPackage(name, mod) {
 registry.set(name, mod)
 return mod
}
export function registeredPackage(name) {
 return registry.get(name) || null
}
export async function loadPackage(name, loader) {
 const mod = await loader()
 registry.set(name, mod)
 return mod
}
