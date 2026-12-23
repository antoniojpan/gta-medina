// Medición ligera de carga. `performance.now()` parte del inicio de navegación
// en el navegador, así que las marcas incluyen descarga, parseo y construcción.
const now = () => (typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now())
const origin = now()
const marks = []
let last = origin

export function mark(name) {
 const t = now()
 marks.push({ name, ms: +(t - last).toFixed(1), at: +t.toFixed(1) })
 last = t
 if (typeof window !== 'undefined') window.__medinaPerf = perfSnapshot()
}

export function measure(name,fn){
 const t=now(),result=fn(),d=now()
 marks.push({ name, ms: +(d - t).toFixed(1), at: +d.toFixed(1) })
 last = d
 if (typeof window !== 'undefined') window.__medinaPerf = perfSnapshot()
 return result
}

export function perfSnapshot() {
 return {
  total: +last.toFixed(1),
  marks: marks.map(m => ({ ...m })),
  memory: typeof performance !== 'undefined' && performance.memory
   ? { usedMB: +(performance.memory.usedJSHeapSize / 1048576).toFixed(1), totalMB: +(performance.memory.totalJSHeapSize / 1048576).toFixed(1) }
   : null
 }
}

export function showPerfPanel() {
 const data = perfSnapshot()
 if (typeof window !== 'undefined') window.__medinaPerf = data
 const want = typeof location !== 'undefined' && /(?:\?|&)perf(?:=|&|$)/.test(location.search)
 if (!want || typeof document === 'undefined') return
 try {
  const el = document.createElement('pre')
  el.id = 'perfPanel'
  el.style.cssText = 'position:fixed;right:12px;top:12px;z-index:9999;background:#101e28ee;color:#d7f0e8;padding:10px 12px;border-radius:8px;font:11px/1.45 ui-monospace,monospace;margin:0;pointer-events:none;max-width:320px;white-space:pre-wrap'
  el.textContent = data.marks.map(m => `${m.name.padEnd(22)} ${String(m.ms).padStart(7)} ms`).join('\n') +
   `\n${'total'.padEnd(22)} ${String(data.total).padStart(7)} ms` +
   (data.memory ? `\nmemoria JS ${data.memory.usedMB} / ${data.memory.totalMB} MB` : '')
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 12000)
 } catch {}
}
