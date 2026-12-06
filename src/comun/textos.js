// Textos por defecto según el tipo de evento. Cualquier modelo los puede usar;
// el JSON los pisa cuando trae su propio texto.

export const esBoda = (cfg) => cfg.tipo === 'boda'

export function encabezado(cfg) {
  if (esBoda(cfg)) return cfg.portada.encabezado || '¡Nos casamos!'
  if (cfg.tipo === 'xv') return cfg.portada.subtitulo || 'Mis 15 años'
  return cfg.portada.subtitulo || 'Mi cumple'
}

export function nombresJuntos(cfg, union = 'y') {
  return esBoda(cfg) ? `${cfg.nombres[0]} ${union} ${cfg.nombres[1]}` : cfg.nombres[0]
}

export function textoConfirmacion(cfg) {
  return cfg.confirmacion?.texto || (esBoda(cfg) ? 'Contamos con tu presencia.' : 'Cuento con tu presencia.')
}

export function textoRegalo(cfg) {
  return cfg.regalo?.texto || (esBoda(cfg)
    ? 'Lo que más queremos es compartir con ustedes nuestro gran día, pero si desean hacernos un regalo, acá van los datos.'
    : 'Lo más importante es que me acompañes en este día tan especial, pero si querés hacerme un regalo, acá van los datos.')
}

export function textoCanciones(cfg) {
  return esBoda(cfg)
    ? '¡Ayudanos sugiriendo las canciones que no pueden faltar en la fiesta!'
    : '¡Ayudame sugiriendo las canciones que no pueden faltar en la fiesta!'
}

// Todas las fotos de la invitación, para los modelos que las muestran juntas.
export const todasLasFotos = (cfg) => [...(cfg.fotos || []), ...(cfg.galeria || [])]

// Imagen principal: la foto de portada o, si la portada es un diseño, su fondo.
export const imagenPortada = (cfg) => cfg.portada.foto || cfg.portada.fondo
