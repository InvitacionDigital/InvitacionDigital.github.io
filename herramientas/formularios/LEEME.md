# Formularios automáticos (Google Forms + planilla)

Con un comando se crean, en tu cuenta de Google, el formulario de confirmación de asistencia,
el de canciones y la planilla donde caen las respuestas. Los links quedan solos en el
`invitacion.json`.

```bash
npm run formularios -- sofiymartin cliente@gmail.com
```

- `sofiymartin`: la carpeta de la invitación.
- `cliente@gmail.com` (opcional): se le comparte la planilla (solo lectura) y le llega un mail de Google.
- Muestra el link de la planilla para mandárselo al cliente y los links para editar los formularios.
- Si la invitación ya tiene formulario, no hace nada salvo que se agregue `--forzar`.

## Instalación (una sola vez, ~5 minutos)

1. Entrar a <https://script.google.com> con la cuenta de Google donde querés que queden los
   formularios y crear un **Proyecto nuevo**. Ponerle de nombre "Invitaciones - formularios".
2. Borrar lo que haya en `Código.gs` y pegar todo el contenido de [`Codigo.gs`](Codigo.gs).
   Guardar.
3. **Configuración del proyecto** (engranaje) → **Propiedades del script** → agregar:
   - `CLAVE`: una contraseña larga inventada (es lo que evita que otro use el script).
   - `CARPETA_ID` (opcional): el ID de una carpeta de Drive para guardar todo ordenado
     (es la parte final del link de la carpeta).
4. Probarlo: arriba elegir la función `probar` y tocar **Ejecutar**. La primera vez Google pide
   permisos (Formularios, Hojas de cálculo y Drive): aceptarlos. En el registro aparecen los links
   de un formulario de prueba (después se puede borrar desde Drive).
5. **Implementar** → **Nueva implementación** → tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   Copiar la **URL de la aplicación web** (termina en `/exec`).
6. En esta carpeta del proyecto: `cp .env.example .env` y completar:
   ```
   FORMULARIOS_URL=<la URL del paso 5>
   FORMULARIOS_CLAVE=<la misma CLAVE del paso 3>
   ```
   El `.env` no se sube a GitHub.

Si más adelante se cambia `Codigo.gs`, hay que volver a pegarlo y hacer
**Implementar → Gestionar implementaciones → Editar → Versión nueva** (la URL no cambia).

## Qué preguntan los formularios

- **¿Venís?** (confirmación): nombre y apellido, si viene (Yendo 🚀 / No voy a poder asistir 🙁),
  contacto, restricción alimenticia (sin TACC, vegetariano, vegano, sin sal, sin azúcar u otra)
  y mensaje. Es igual a los que se venían armando a mano; habla en plural en bodas y eventos.
- **Canciones:** canción y artista, nombre.

Se pueden cambiar las preguntas en `Codigo.gs` (función `crearFormularios`) o a mano en cada
formulario con el link de edición.
