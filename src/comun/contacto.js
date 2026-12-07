// Números de vendedores.json, que el plugin (plugin/invitaciones.js) inyecta en el build.
/* global __VENDEDORES__ */
const VENDEDORES = __VENDEDORES__

// WhatsApp del vendedor: aparece en el pie de cada invitación ("¿Querés la tuya?") y en la landing.
// Cada invitación puede traer el suyo en "vendedor" (el de quien la vendió); si no, va este.
export const WHATSAPP_POR_DEFECTO = '11 3095 4373'

// Acepta el número como lo escribiría cualquiera ("11 3095-4373", "+54 9 11 3095 4373", ...)
// y lo pasa al formato internacional que pide wa.me (Argentina, celular: 549 + área + número).
export function normalizarWhatsApp(numero) {
  let n = String(numero).replace(/\D/g, '')
  if (n.startsWith('0')) n = n.slice(1) // 011 ...
  if (n.length === 10) n = `549${n}` // 11 3095 4373
  else if (n.length === 12 && n.startsWith('54')) n = `549${n.slice(2)}` // 54 11 3095 4373
  return n
}

export const linkWhatsApp = (numero = WHATSAPP_POR_DEFECTO, texto = 'Hola, quiero consultar por una invitación digital personalizada') =>
  `https://wa.me/${normalizarWhatsApp(numero || WHATSAPP_POR_DEFECTO)}?text=${encodeURIComponent(texto)}`

// Link personal de cada vendedor: /v/<número>/ (p. ej. /v/1130954373/). Muestra la landing con
// su WhatsApp y lo recuerda en el navegador, así las demos y las visitas siguientes también lo usan.
// Solo valen los números de vendedores.json: cualquier otro /v/... redirige al link principal.
const CLAVE_VENDEDOR = 'vendedor'
const LINK_PRINCIPAL = `/v/${normalizarWhatsApp(WHATSAPP_POR_DEFECTO).slice(3)}/`

export function vendedorDeLaVisita() {
  const m = window.location.pathname.match(/^\/v\/([^/]*)\/?$/)
  if (m && !VENDEDORES.includes(m[1])) {
    window.location.replace(LINK_PRINCIPAL)
    return undefined
  }
  try {
    if (m) localStorage.setItem(CLAVE_VENDEDOR, m[1])
    const guardado = m?.[1] || localStorage.getItem(CLAVE_VENDEDOR)
    return VENDEDORES.includes(guardado) ? guardado : undefined
  } catch {
    return m?.[1] // sin localStorage (modo privado estricto): solo vale en esta página
  }
}
