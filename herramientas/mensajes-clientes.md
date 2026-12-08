# Mensajes para clientes

Textos listos para copiar y pegar en WhatsApp. Los asteriscos (`*así*`) salen en negrita.
Cambiar lo que está entre corchetes antes de mandar.

## 1. Datos para armar la invitación

Sirve para cualquier evento: casamiento, 15, cumpleaños, bautismo, etc.

```
¡Hola! Para armar tu invitación necesito estos datos. Podés responder todo junto o de a partes, como te quede cómodo.

*1. Modelo*
Clásico, Moderno o Sobre (los ves en https://invitaciondigital.github.io/#modelos)

*2. Evento y nombres*
Qué se festeja y cómo querés que aparezca (por ejemplo "Sofi y Martín", "Mis 15 · Cata", "Los 30 de Juli", "Bautismo de Benja")

*3. Fecha y hora*

*4. Ceremonia* (si hay)
Iglesia, civil o misa: lugar, dirección y hora

*5. Fiesta*
Lugar, dirección, hora de inicio y de fin

*6. Dress code* (opcional)
Por ejemplo: Elegante, Elegante sport, Informal. Si querés, una aclaración (colores a evitar, etc.)

*7. Canciones*
¿Querés que los invitados puedan sugerir temas para la fiesta? Sí / No

*8. Regalos* (opcional)
Titular, banco, CBU y/o alias. Si va a haber cofre o urna, también.

*9. Portada*
Es lo primero que se ve al abrir la invitación. Puede ser:
• Una foto tuya o de ustedes de fondo, o
• Un diseño (flores, acuarela, ilustración, etc.). Si te gusta alguno, mandame la imagen o el link. Podés buscar ideas en Pinterest: https://ar.pinterest.com/search/pins/?q=fondo%20invitacion

*10. Fotos*
• Entre 2 y 6 para la invitación
• Si querés carrusel, hasta 10 más
Mandalas *como documento* 📎 así no pierden calidad.

*11. Música* (opcional)
El tema que querés que suene de fondo (link de YouTube o Spotify)

*12. Colores y estilo*
Los colores de la fiesta, o una imagen de Pinterest que te guste de inspiración

*13. Frase o aclaraciones* (opcional)
Una frase de bienvenida, o avisos como "evento solo para adultos". Si no, elegimos una nosotros.

*14. Algo especial* (opcional)
Si te gustaría sumar algo distinto o personalizar algún detalle, contame. Por ejemplo: un detalle en el diseño, un texto o dedicatoria, una sección extra (su historia, el cronograma de la noche, alojamiento para los que viajan) o lo que se te ocurra. Lo vemos juntos.

Todo lo que pongas se va a ver en la invitación, que es accesible para quien tenga el link. Cualquier duda me preguntás 😊
```

## 2. Entrega

```
¡Lista tu invitación! 🎉

👉 [link de la invitación]

Revisala con tiempo y avisame si querés cambiar algo. Cuando esté todo bien, ya la podés mandar por WhatsApp o compartir donde quieras: al pegar el link aparece una vista previa con los nombres y la fecha.

📋 Las confirmaciones de asistencia van a ir llegando a esta planilla:
[link de la planilla]
```

## Uso interno: de la respuesta a la invitación publicada

1. Pegarle a Claude la respuesta del cliente y guardar las fotos en `invitaciones/<slug>/` (slug corto y sin espacios, p. ej. `sofiymartin`).
2. Claude arma `invitaciones/<slug>/invitacion.json` siguiendo la tabla de campos del README. El modelo y los colores salen de los puntos 1 y 12, y la portada del 9 (foto o diseño); si mandaron Pinterest, se eligen colores que combinen.
3. `npm run formularios -- <slug> [mail del cliente]`: crea el formulario de confirmación (y el de canciones si dijo que sí), comparte la planilla y escribe los links en el JSON.
4. Música: guardar el mp3 en la carpeta y agregar `"musica": "cancion.mp3"`.
5. `npm run dev` para revisarla en `http://localhost:5173/<slug>/`, después commit y push: se publica sola en `https://invitaciondigital.github.io/<slug>/`.
6. Mandar el mensaje de entrega (punto 2) con el link de la invitación y el de la planilla que imprimió el paso 3.
