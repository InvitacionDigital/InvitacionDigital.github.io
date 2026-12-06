// Modelos y categorías de la landing. Es JS plano (sin JSX) porque también lo usa
// scripts/og.mjs para sacar las capturas de cada demo durante el build.

export const MODELOS = [
  { id: 'clasico', nombre: 'Clásico', descripcion: 'Tarjetas con detalles dorados, íconos animados y la portada con el diseño que elijas.' },
  { id: 'moderno', nombre: 'Moderno', descripcion: 'Tu foto a pantalla completa, tipografía elegante, itinerario del día y collage de fotos.' },
  { id: 'sobre', nombre: 'Sobre', descripcion: 'Se abre como un sobre con sello de cera y sigue en estilo papelería fina.' },
]

// Casamiento y 15 tienen demos propias; el resto usa las demos de evento con el título cambiado.
export const CATEGORIAS = [
  { id: 'boda', nombre: 'Casamientos', demos: { clasico: 'boda-clasica', moderno: 'boda-moderna', sobre: 'boda-sobre' } },
  { id: 'xv', nombre: '15 años', demos: { clasico: 'xv-clasico', moderno: 'xv-moderno', sobre: 'xv-sobre' } },
  { id: 'cumple', nombre: 'Cumpleaños', titulo: 'Los 30 de Juli', sub: 'Vení a festejar' },
  { id: 'bautismo', nombre: 'Bautismos', titulo: 'Bautismo de Benja', sub: 'Te invitamos al' },
  { id: 'comunion', nombre: 'Comuniones', titulo: 'Comunión de Sofi', sub: 'Te invitamos a la' },
  { id: 'baby', nombre: 'Baby shower', titulo: 'Baby Shower', sub: 'Te invitamos al' },
  { id: 'aniversario', nombre: 'Aniversarios', titulo: 'Nuestros 25 años', sub: 'Celebramos' },
  { id: 'egresados', nombre: 'Egresados', titulo: 'Egresados 2027', sub: 'Fiesta de' },
  { id: 'evento', nombre: 'Otros eventos', titulo: 'Tu Evento', sub: 'Te invitamos a' },
]

export function urlDemo(categoria, modelo) {
  if (categoria.demos) return `/${categoria.demos[modelo]}/`
  const params = new URLSearchParams({ titulo: categoria.titulo, sub: categoria.sub })
  return `/evento-${modelo}/?${params}`
}

// Captura fija de la demo (la genera scripts/og.mjs en dist/capturas/).
export function capturaDemo(categoria, modelo) {
  const nombre = categoria.demos ? categoria.demos[modelo] : `${categoria.id}-${modelo}`
  return `/capturas/${nombre}.jpg`
}
