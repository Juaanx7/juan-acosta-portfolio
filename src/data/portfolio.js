export const links = {
  github: 'https://github.com/Juaanx7',
  linkedin: 'https://www.linkedin.com/in/juan-acosta-qui%C3%B1ones/',
  email: 'juaanx7@gmail.com',
  photography: 'https://www.juanacostaph.com.ar/',
  instagram: 'https://www.instagram.com/juanacostaph/'
}

export const sections = [
  { id: 'proyectos', name: 'Proyectos', label: '01 / Proyectos', title: 'Una selección de mi trabajo.' },
  { id: 'sobre-mi', name: 'Sobre mí', label: '02 / Sobre mí', title: 'De entender el problema a construir la solución.' },
  { id: 'fotografia', name: 'Fotografía', label: '03 / Fotografía', title: 'También cuento historias con imágenes.' },
  { id: 'contacto', name: 'Contacto', label: '04 / Contacto', title: '¿Construimos algo juntos?' }
]

export const copy = {
  greeting: 'Hola, soy', name: 'Juan Acosta', role: 'Desarrollador Full Stack',
  intro: 'Desarrollo aplicaciones web a partir de necesidades reales, combinando funcionalidad, diseño y una experiencia sencilla de usar.',
  about: [
    'Soy Juan Acosta, desarrollador Full Stack y técnico en el área de Internet de una cooperativa en San Marcos Sierras, Córdoba. Mi experiencia técnica me permite conocer de cerca las necesidades de quienes usan las herramientas que desarrollo.',
    'Me interesa transformar esas necesidades en aplicaciones claras y funcionales, acompañando el proceso desde la idea inicial hasta su implementación y mejora.'
  ],
  photography: 'La fotografía es mi espacio para explorar, observar y contar historias a través de paisajes, deportes y experiencias.',
  contact: 'Estoy abierto a oportunidades laborales y proyectos independientes.',
  footer: 'Juan Acosta · Desarrollo web'
}

export const technologies = {
  Frontend: ['JavaScript', 'React', 'HTML', 'SCSS', 'Vite'],
  Backend: ['Node.js', 'Express', 'MongoDB'],
  Herramientas: ['Git', 'GitHub', 'Figma']
}

// Rutas relativas a public/. Agregar un alt descriptivo al configurar cada foto.
export const photos = [
  {
    theme: 'Paisaje', src: 'images/paisaje-cerro-el-mastil.webp',
    alt: 'Sierras iluminadas por la luz cálida del atardecer',
    objectPosition: '50% 50%'
  },
  {
    theme: 'Deportes', src: 'images/deportes-enduro-las-pircas.webp',
    alt: 'Ciclista de montaña realizando un salto sobre un sendero',
    objectPosition: '50% 50%'
  },
  {
    theme: 'Conciertos', src: 'images/conciertos-festival-de-la-miel.webp',
    alt: 'Cantante frente al micrófono durante un concierto con iluminación azul y violeta',
    objectPosition: '30% 50%'
  }
]

export const featured = [
  {
    id: 'coopeweb', title: 'CoopeWeb', category: 'Aplicación web',
    description: 'Aplicación para planificar tareas técnicas y dar seguimiento a reclamos en una cooperativa. Me encargué del proceso completo, desde identificar la necesidad y desarrollar la solución hasta implementarla y capacitar a sus usuarios.',
    tech: ['React', 'Vite', 'SCSS', 'Node.js', 'Express', 'MongoDB Atlas'],
    image: 'images/coopeweb.png', imageWidth: 1485, imageHeight: 1059,
    alt: 'Tablero semanal de tareas de CoopeWeb con datos de clientes anonimizados',
    accessNote: 'Aplicación de uso interno · Código privado',
    demo: null, code: null,
    details: [
      ['Contexto', 'A partir de mi trabajo en el área de Internet de una cooperativa, identifiqué una necesidad en la organización y el seguimiento de las tareas. Ideé una solución, desarrollé la aplicación y presenté el proyecto al consejo de administración.'],
      ['Mi participación', 'Estuve a cargo de todo el proceso: identificación del problema, diseño de la solución, desarrollo frontend y backend, puesta en funcionamiento y capacitación de los empleados involucrados. Tras la implementación, continué corrigiendo errores, incorporando mejoras y desarrollando nuevas funcionalidades.'],
      ['Principal desafío', 'El mayor desafío fue lograr que la aplicación resultara sencilla de utilizar para empleados de distintas áreas. Esto guio las decisiones sobre la interfaz y la organización de las funciones, buscando que cada usuario pudiera realizar sus tareas sin complicaciones.'],
      ['Funciones', ['Planificación semanal con arrastrar y soltar.', 'Seguimiento del estado de las tareas.', 'Historial mensual.', 'Exportación a PDF.', 'Estadísticas.', 'Permisos según el rol del usuario.']]
    ]
  },
  {
    id: 'photography', title: 'Juan Acosta Photography', category: 'Portfolio y tienda',
    description: 'Diseñé y desarrollé mi sitio de fotografía para mostrar mi trabajo y facilitar la venta de fotos de eventos deportivos. Los visitantes pueden ingresar al evento, seleccionar sus fotografías y enviar el pedido por WhatsApp para coordinar la compra y la entrega.',
    tech: ['React', 'Vite', 'SCSS', 'Cloudinary'],
    image: 'images/juan-acosta-photography.webp', imageWidth: 2527, imageHeight: 1260,
    alt: 'Página de inicio de Juan Acosta Photography con una fotografía de Pampa de Achala',
    demo: links.photography,
    code: 'https://github.com/Juaanx7/juan-acosta-photography',
    details: [
      ['Mi participación', 'Como proyecto propio, estuve a cargo de todo el diseño y desarrollo, desde la presentación de las galerías hasta el recorrido de selección y solicitud de fotografías.'],
      ['Principal desafío', 'Uno de los principales desafíos fue resolver el almacenamiento de las fotografías en la nube y ofrecer versiones de menor peso para su visualización. También trabajé en simplificar la navegación y la selección de imágenes, buscando que los visitantes pudieran encontrar sus fotos y completar el pedido con facilidad.']
    ]
  }
]

export const additional = [
  {
    title: 'VelocNet', category: 'Proyecto de demostración',
    description: 'Landing page para una empresa ficticia de Internet, enfocada en presentar sus planes y servicios de forma clara, con un diseño adaptable a distintos dispositivos.',
    tech: ['React', 'Vite', 'SCSS', 'Framer Motion'],
    demo: 'https://landingisp.onrender.com',
    code: 'https://github.com/Juaanx7/LandingISP'
  },
  {
    title: 'NetworkPulse', category: 'Proyecto de demostración',
    description: 'Interfaz de dashboard para visualizar información de una red mediante gráficos, tablas y filtros. Utiliza datos simulados para demostrar la navegación y consulta de métricas.',
    tech: ['React', 'Vite', 'SCSS', 'React Router', 'Recharts'],
    demo: 'https://networkpulse-dashboard.onrender.com',
    code: 'https://github.com/Juaanx7/networkpulse-dashboard'
  }
]
