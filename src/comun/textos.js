// Textos por defecto según el tipo de evento. Cualquier modelo los puede usar;
// el JSON los pisa cuando trae su propio texto.

// Tipos: "boda" (dos nombres), "xv" y "cumple" (un nombre) y "evento" (cualquier otra
// celebración: en "nombres" va el título, p. ej. ["Fiesta de Egresados"]).
export const esBoda = (cfg) => cfg.tipo === 'boda'

// Boda y evento hablan en plural ("Contamos con tu presencia"); xv y cumple en singular.
export const enPlural = (cfg) => cfg.tipo === 'boda' || cfg.tipo === 'evento'

const SUBTITULOS = { xv: 'Mis 15 años', cumple: 'Mi cumple', evento: 'Te invitamos a' }

export function encabezado(cfg) {
  if (esBoda(cfg)) return cfg.portada.encabezado || '¡Nos casamos!'
  return cfg.portada.subtitulo || SUBTITULOS[cfg.tipo]
}

export function nombresJuntos(cfg, union = 'y') {
  return esBoda(cfg) ? `${cfg.nombres[0]} ${union} ${cfg.nombres[1]}` : cfg.nombres[0]
}

export function textoConfirmacion(cfg) {
  return cfg.confirmacion?.texto || (enPlural(cfg) ? 'Contamos con tu presencia.' : 'Cuento con tu presencia.')
}

export function textoRegalo(cfg) {
  if (cfg.regalo?.texto) return cfg.regalo.texto
  if (esBoda(cfg)) return 'Lo que más queremos es compartir con ustedes nuestro gran día, pero si desean hacernos un regalo, acá van los datos.'
  if (enPlural(cfg)) return 'Lo más importante es que nos acompañes, pero si querés hacernos un regalo, acá van los datos.'
  return 'Lo más importante es que me acompañes en este día tan especial, pero si querés hacerme un regalo, acá van los datos.'
}

export function textoCanciones(cfg) {
  return enPlural(cfg)
    ? '¡Ayudanos sugiriendo las canciones que no pueden faltar en la fiesta!'
    : '¡Ayudame sugiriendo las canciones que no pueden faltar en la fiesta!'
}

// Todas las fotos de la invitación, para los modelos que las muestran juntas.
export const todasLasFotos = (cfg) => [...(cfg.fotos || []), ...(cfg.galeria || [])]

// Imagen principal: la foto de portada o, si la portada es un diseño, su fondo.
export const imagenPortada = (cfg) => cfg.portada.foto || cfg.portada.fondo
