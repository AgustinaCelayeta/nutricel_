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
- Completa los datos de contacto y la URL de privacidad en `src/config.ts`. Usa una dirección de correo sin el prefijo `mailto:` y URLs HTTPS completas para Instagram y WhatsApp.
- Configura la URL de reserva por servicio en `bookingUrls`. El formulario mostrará el acceso al calendario para el servicio elegido. La disponibilidad y las confirmaciones las gestiona la plataforma conectada.
- Mientras el email está vacío, el formulario prepara un borrador local que se puede copiar. Al configurar el email, abre el cliente de correo con el mensaje preparado. El visitante debe enviarlo desde allí.
- Edita los servicios, las etiquetas de navegación y los textos alternativos en `src/content.es.ts`. Los textos de sección y de formulario están en `src/App.tsx` y `src/components.tsx`. Puedes añadir catálogos equivalentes para inglés e italiano antes de incorporar un selector de idioma.

## GitHub Pages

1. Sube el proyecto a la rama `main` del repositorio de GitHub.
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions** como fuente.
3. Ejecuta **Deploy to GitHub Pages** desde la pestaña **Actions** para el primer despliegue si el push inicial ocurrió antes de activar Pages. Los siguientes pushes a `main` ejecutan el workflow automáticamente.
4. Abre la URL que aparece en el entorno `github-pages`.

La base relativa `./` de Vite permite usar un sitio de proyecto bajo `/nombre-del-repositorio/` o alojarlo en la raíz de un dominio. Los retratos y PDF usan esa misma base.
