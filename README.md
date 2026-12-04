# Agustina Sol Celayeta · Nutricionista

Sitio profesional en español, construido con React, TypeScript, Vite, CSS y Lucide.

## Desarrollo

Usa Node 22 y npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

La compilación comprueba TypeScript y genera el sitio estático en `dist/`.

## Personalización

- Sube tus retratos JPEG a `public/images/agustina-hero.jpg` y `public/images/agustina-about.jpg`. Hasta entonces se usan escenas gastronómicas. Las seis imágenes editoriales de muestra fueron generadas para este proyecto.
- Sube los PDF reales a `public/cv/cv-agustina-es.pdf`, `public/cv/cv-agustina-en.pdf` y `public/cv/cv-agustina-it.pdf`. Cada tarjeta se activa cuando el archivo devuelve una respuesta válida de tipo PDF.
- Los datos de contacto y la URL opcional de privacidad se editan en `src/config.ts`. El formulario abre un borrador dirigido a Consultas.nutricel@gmail.com. El visitante debe enviarlo desde su aplicación de correo.
- Edita los servicios, las etiquetas de navegación y los textos alternativos en `src/content.es.ts`. Los textos de sección y de formulario están en `src/App.tsx` y `src/components.tsx`.

## Reservas con Google Calendar

1. Desde un ordenador, inicia sesión en [Google Calendar](https://calendar.google.com/) con `Consultas.nutricel@gmail.com`. Pulsa **Crear → Agenda de citas**.
2. Crea una agenda titulada **Consulta nutricional**, **Plan de acompañamiento** o **Antropometría** para cada servicio que admita tu cuenta. En cada agenda, ajusta la duración a **30 minutos** y la disponibilidad recurrente a **lunes a viernes, de 08:00 a 19:00**, en la zona horaria **Europe/Madrid**. El último turno empieza a las **18:30**. Desactiva sábado y domingo y deja el margen entre citas en cero si quieres turnos consecutivos.
3. Usa el mismo calendario principal para guardar las citas de los tres servicios y verifica que esté marcada la opción **Consultar la disponibilidad en los calendarios**. Así los eventos marcados como **Ocupado**, incluidas las citas de los otros servicios, bloquean ese horario. Para festivos o ausencias, crea un evento de día completo marcado **Ocupado**. Para bloquear un turno concreto, crea un evento con esa hora.
4. En **Siguiente**, añade la descripción del servicio y la modalidad o ubicación. Google pide nombre, apellidos y correo. En **Formulario de reserva**, añade el teléfono y un campo opcional para comentarios si están disponibles. Google gestiona las confirmaciones. Verifica los correos del cliente y del titular de la agenda con una reserva de prueba. Los recordatorios automáticos adicionales dependen del plan.
5. Guarda la agenda. En el panel lateral **Páginas de reserva**, sitúa el cursor encima del servicio y pulsa **Copiar enlace**. Abre el enlace en una ventana privada para verificar que es la página pública de ese servicio.
6. Pega cada URL pública entre las comillas de su constante en `src/config.ts`. Puedes editar este archivo desde GitHub con el icono del lápiz y guardar en `main`.

| Servicio | Constante |
| --- | --- |
| Consulta nutricional | `consultationBookingUrl` |
| Plan de acompañamiento | `nutritionPlanBookingUrl` |
| Antropometría | `anthropometryBookingUrl` |

Cada botón abre su agenda en otra pestaña. Mientras su URL esté vacía, el botón indica que abre WhatsApp. Usa únicamente enlaces públicos de reserva.

**Cuenta personal sin plan elegible.** Google permite una sola página de reserva. Puedes crear una agenda general llamada **Nutricel · Reserva tu consulta**, añadir un campo obligatorio para indicar el servicio si está disponible y colocar la misma URL en las tres constantes. Para tres agendas independientes hace falta una suscripción de Google elegible.

Las reservas aparecen en Google Calendar. Abre el evento para revisarlo o cancelarlo. Para reprogramar, usa la opción que muestre Google o cancela la cita y comparte el enlace para elegir otro horario. Después de configurar las agendas, prueba una reserva, verifica que el turno desaparece de las otras agendas que comparten ese calendario y cancela la prueba.

[Crear una agenda de citas](https://support.google.com/calendar/answer/10729749?hl=es) · [Compartir la página de reserva](https://support.google.com/calendar/answer/10733297?hl=es) · [Comparar funciones según el plan](https://support.google.com/calendar/answer/16287038?hl=es)

## GitHub Pages

1. Sube el proyecto a la rama `main` del repositorio de GitHub.
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions** como fuente.
3. Ejecuta **Deploy to GitHub Pages** desde la pestaña **Actions** para el primer despliegue si el push inicial ocurrió antes de activar Pages. Los siguientes pushes a `main` ejecutan el workflow automáticamente.
4. Abre la URL que aparece en el entorno `github-pages`.

La base relativa `./` de Vite permite usar un sitio de proyecto bajo `/nombre-del-repositorio/` o alojarlo en la raíz de un dominio. Los retratos y PDF usan esa misma base.
