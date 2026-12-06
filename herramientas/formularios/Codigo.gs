/**
 * Crea los Google Forms y la planilla de una invitación.
 *
 * Se instala una sola vez en la cuenta de Google con la que se hacen los formularios
 * (ver LEEME.md) y se publica como aplicación web. El comando
 * `npm run formularios -- <invitación> [mail del cliente]` le manda los datos y recibe los links.
 *
 * Crea:
 *  - Formulario "Confirmación de asistencia" (nombre, si va, cuántos, restricciones, mensaje).
 *  - Formulario "Canciones" (canción y artista, nombre).
 *  - Planilla "Invitados · <título>" con las respuestas de los dos, en pestañas separadas.
 *  - Si viene el mail del cliente, le comparte la planilla.
 *
 * Propiedades del script (Configuración del proyecto → Propiedades del script):
 *  - CLAVE (obligatoria): la misma que FORMULARIOS_CLAVE en el .env local. Sin ella no responde.
 *  - CARPETA_ID (opcional): carpeta de Drive donde guardar los formularios y planillas.
 */

function doPost(e) {
  let datos
  try {
    datos = JSON.parse(e.postData.contents)
  } catch (err) {
    return responder({ error: 'El pedido no es un JSON válido' })
  }
  const clave = PropertiesService.getScriptProperties().getProperty('CLAVE')
  if (!clave || datos.clave !== clave) return responder({ error: 'Clave incorrecta' })
  try {
    return responder(crearFormularios(datos))
  } catch (err) {
    return responder({ error: String(err) })
  }
}

function crearFormularios(datos) {
  const titulo = datos.titulo
  if (!titulo) throw new Error('Falta "titulo"')
  const fecha = datos.fecha ? ` · ${datos.fecha}` : ''

  const planilla = SpreadsheetApp.create(`Invitados · ${titulo}`)

  const asistencia = FormApp.create(`Confirmación de asistencia · ${titulo}`)
  asistencia
    .setDescription(`${titulo}${fecha}\n¡Contanos si venís!`)
    .setConfirmationMessage('¡Gracias por confirmar! 💌')
    .setShowLinkToRespondAgain(false)
    .setAllowResponseEdits(false)
  asistencia.addTextItem().setTitle('Nombre y apellido').setRequired(true)
  asistencia.addMultipleChoiceItem()
    .setTitle('¿Vas a venir?')
    .setChoiceValues(['Sí, ¡ahí estaré!', 'No voy a poder'])
    .setRequired(true)
  asistencia.addTextItem()
    .setTitle('¿Cuántas personas son, contándote?')
    .setValidation(FormApp.createTextValidation().requireNumberGreaterThan(0).build())
  asistencia.addTextItem()
    .setTitle('¿Alguna restricción alimentaria?')
    .setHelpText('Vegetariano, vegano, celíaco, alergias…')
  asistencia.addParagraphTextItem().setTitle('¿Querés dejar un mensaje?')
  asistencia.setDestination(FormApp.DestinationType.SPREADSHEET, planilla.getId())

  let canciones = null
  if (datos.conCanciones !== false) {
    canciones = FormApp.create(`Canciones · ${titulo}`)
    canciones
      .setDescription(`${titulo}${fecha}\n¿Qué canción no puede faltar en la fiesta?`)
      .setConfirmationMessage('¡Gracias! La sumamos a la lista 🎶')
    canciones.addTextItem().setTitle('Canción y artista').setRequired(true)
    canciones.addTextItem().setTitle('Tu nombre')
    canciones.setDestination(FormApp.DestinationType.SPREADSHEET, planilla.getId())
  }

  ordenarPestanias(planilla, asistencia, canciones)

  if (datos.emailCliente) planilla.addViewer(datos.emailCliente)

  const carpetaId = PropertiesService.getScriptProperties().getProperty('CARPETA_ID')
  if (carpetaId) {
    const carpeta = DriveApp.getFolderById(carpetaId)
    ;[planilla.getId(), asistencia.getId(), canciones && canciones.getId()]
      .filter(Boolean)
      .forEach((id) => DriveApp.getFileById(id).moveTo(carpeta))
  }

  return {
    confirmacion: linkCorto(asistencia),
    canciones: canciones ? linkCorto(canciones) : null,
    planilla: planilla.getUrl(),
    editarConfirmacion: asistencia.getEditUrl(),
    editarCanciones: canciones ? canciones.getEditUrl() : null,
  }
}

// Las respuestas de cada formulario caen en una pestaña nueva; les pone nombre y borra la vacía.
function ordenarPestanias(planilla, asistencia, canciones) {
  SpreadsheetApp.flush()
  const nombres = [[asistencia, 'Confirmaciones'], [canciones, 'Canciones']]
  planilla.getSheets().forEach((hoja) => {
    const url = hoja.getFormUrl()
    if (!url) return
    nombres.forEach(([form, nombre]) => {
      if (form && url.indexOf(form.getId()) !== -1) hoja.setName(nombre)
    })
  })
  planilla.getSheets()
    .filter((hoja) => !hoja.getFormUrl() && planilla.getSheets().length > 1)
    .forEach((hoja) => planilla.deleteSheet(hoja))
}

function linkCorto(form) {
  const url = form.getPublishedUrl()
  try {
    return form.shortenFormUrl(url)
  } catch (err) {
    return url
  }
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON)
}

// Para probar desde el editor de Apps Script (botón "Ejecutar"): crea formularios de prueba
// y muestra los links en el registro. Borrarlos después desde Drive.
function probar() {
  Logger.log(JSON.stringify(crearFormularios({ titulo: 'Prueba', fecha: '01/01/2030' }), null, 2))
}
