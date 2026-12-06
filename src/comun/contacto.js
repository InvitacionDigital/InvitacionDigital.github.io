// Datos de contacto del negocio: los usan el pie de cada invitación y la landing.
export const WHATSAPP = '541123481322'

export const linkWhatsApp = (texto = 'Hola, quiero consultar por una invitación digital personalizada') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
