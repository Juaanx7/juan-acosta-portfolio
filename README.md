# Portfolio de Juan Acosta

Portfolio personal de una sola página, desarrollado con React, Vite, JavaScript y SCSS. El retrato original se sirve desde el proyecto. La página funciona en un alojamiento estático.

## Ejecutar localmente

Usá Node.js 22.12 o posterior y npm. Desde esta carpeta ejecutá:

```sh
npm install
npm run dev
```

Abrí la dirección local que imprime Vite. Para compilar y revisar la versión de producción:

```sh
npm run build
npm run preview
```

Publicá **el contenido de `dist/`** en tu alojamiento estático. Vite usa una base relativa para que el sitio también funcione en un subdirectorio.

## Editar contenido

En `src/data/portfolio.js` están los textos, títulos de sección, tecnologías, proyectos, fotos y enlaces. Cada proyecto destacado tiene un arreglo de subtítulos y párrafos para su detalle expandible.

En `src/styles/site.scss` están la paleta, el ancho máximo de lectura, la separación entre secciones y los ajustes para distintos tamaños de pantalla.

## Capturas incorporadas

- CoopeWeb usa el tablero semanal anonimizado de `public/images/coopeweb.png` (1485 × 1059).
- Juan Acosta Photography usa la captura de Pampa de Achala en `public/images/juan-acosta-photography.webp` (2527 × 1260), convertida a WebP sin pérdida.

Para reemplazar una captura, actualizá `image` con la ruta relativa a `public/`, `alt` con su descripción e `imageWidth` e `imageHeight` con sus dimensiones en píxeles. El navegador usa esas dimensiones para reservar el espacio antes de cargar la imagen.

## Fotografías incorporadas

La galería incluye Paisaje (Cerro El Mástil, DSC09210), Deportes (enduro en Las Pircas, DSC04625) y Conciertos (Festival de la Miel, DSC06530). Las copias WebP de 1440 px de ancho en `public/images/` conservan el encuadre completo. En el arreglo `photos`, `objectPosition` permite desplazar cada foto dentro de su marco 4:3 sin volver a exportarla.

## Proyectos y accesos

- **CoopeWeb** es una aplicación de uso interno con repositorio privado. El portfolio muestra la captura anonimizada y el detalle del proyecto. Los campos `demo` y `code` quedan en `null`.
- **Juan Acosta Photography** ofrece enlaces al sitio y al repositorio. Usa React, Vite, SCSS y Cloudinary.
- **VelocNet** es un proyecto de demostración con demo y código. Usa React, Vite, SCSS y Framer Motion.
- **NetworkPulse** es un proyecto de demostración con demo, código y datos simulados. Usa React, Vite, SCSS, React Router y Recharts.

El retrato está en `public/images/juan-acosta.png`. Las ilustraciones esquemáticas de proyectos y los espacios de fotografía se reemplazan automáticamente al configurar las imágenes.
