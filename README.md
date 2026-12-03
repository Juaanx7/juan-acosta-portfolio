# Juan Acosta — Portfolio de desarrollo web

<img width="1485" height="882" alt="Captura de pantalla 2026-12-03 193715" src="https://github.com/user-attachments/assets/a6d46eda-2b84-47e1-8010-fa10f9c89d5f" />

Deploy: https://juan-acosta-portfolio.vercel.app/

Mi portfolio personal como desarrollador Full Stack. Reúne proyectos, experiencia y tecnologías con las que trabajo, junto con una selección de mi fotografía.

Lo desarrollé para presentar mi trabajo a potenciales empleadores y clientes, poniendo el foco en cómo abordo necesidades reales y las transformo en aplicaciones web.

## Vista general

Sitio de una sola página con diseño responsive, una estética azul noche y un retrato personalizado en pixel art.

Incluye:

- Presentación y enlaces profesionales.
- Proyectos destacados con detalles expandibles.
- Información sobre mi experiencia y tecnologías.
- Galería de fotografías propias.
- Contacto por correo.

La interfaz incorpora navegación fija, una animación de escritura en la presentación y transiciones de entrada al recorrer las secciones. Las animaciones respetan la preferencia de movimiento reducido del usuario.

## Tecnologías

- React
- JavaScript
- Vite
- SCSS

El portfolio funciona como un sitio estático y no requiere backend ni base de datos.

## Proyectos presentados

### CoopeWeb

Aplicación para organizar tareas técnicas y dar seguimiento a reclamos en una cooperativa.

Estuve a cargo de la identificación del problema, el diseño y desarrollo de la solución, la presentación al consejo de administración, la implementación y la capacitación de los empleados involucrados. También continúo realizando correcciones y mejoras.

Es una aplicación de uso interno con código privado. El portfolio incluye una captura anonimizada y una descripción del trabajo realizado.

### Juan Acosta Photography

Portfolio y tienda de fotografía que diseñé y desarrollé para mostrar mi trabajo y gestionar pedidos de fotos de eventos deportivos mediante WhatsApp.

**Tecnologías:** React, Vite, SCSS y Cloudinary.

[Sitio web](https://www.juanacostaph.com.ar/) · [Repositorio](https://github.com/Juaanx7/juan-acosta-photography)

### VelocNet

Landing page de demostración para una empresa ficticia de servicios de Internet.

**Tecnologías:** React, Vite, SCSS y Framer Motion.

[Demo](https://landingisp.onrender.com) · [Repositorio](https://github.com/Juaanx7/LandingISP)

### NetworkPulse

Dashboard de demostración para consultar información de una red mediante gráficos, tablas y filtros con datos simulados.

**Tecnologías:** React, Vite, SCSS, React Router y Recharts.

[Demo](https://networkpulse-dashboard.onrender.com) · [Repositorio](https://github.com/Juaanx7/networkpulse-dashboard)

## Ejecución local

Requisitos: Node.js 22.12 o posterior y npm.

Instalar las dependencias:

```sh
npm install
```

Iniciar el servidor de desarrollo:

```sh
npm run dev
```

Abrir la dirección que indica Vite en la terminal.

## Compilación

Generar la versión de producción:

```sh
npm run build
```

Revisarla localmente:

```sh
npm run preview
```

Los archivos de producción se generan en `dist/` y pueden publicarse en un alojamiento estático.

## Personalización del contenido

- `src/data/portfolio.js`: textos, proyectos, tecnologías, fotografías y enlaces.
- `src/styles/site.scss`: estilos generales, colores, espaciado y diseño responsive.
- `public/images/`: retrato, capturas de proyectos y fotografías.

Las imágenes de proyectos incluyen texto alternativo y dimensiones para reservar su espacio durante la carga. Las fotografías permiten ajustar el encuadre mediante la propiedad `objectPosition`.

## Autor

**Juan Acosta**  
Desarrollador Full Stack · San Marcos Sierras, Córdoba, Argentina.

[GitHub](https://github.com/Juaanx7) · [LinkedIn](https://www.linkedin.com/in/juan-acosta-qui%C3%B1ones/) · [Fotografía](https://www.juanacostaph.com.ar/)

**Contacto:** [juaanx7@gmail.com](mailto:juaanx7@gmail.com)
