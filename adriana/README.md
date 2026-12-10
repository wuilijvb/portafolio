# Portafolio web — Adriana Itzel Lona Valtierra

Portafolio personal en español para presentar proyectos académicos, habilidades, formación y experiencia de servicio social. Diseño responsivo en tonos rosa metálico y fondos rosa empolvado, con órbitas y esfera animadas y retrato ovalado en la sección «Sobre mí», construido con HTML, CSS y JavaScript sin dependencias de ejecución.

## Vista previa

### Miga — punto de venta e inventario

![Punto de venta Miga con catálogo y panel de venta](assets/miga-pos.jpg)

### Tablero e inventario de Miga

![Tablero del sistema Miga](assets/miga-dashboard.jpg)

![Inventario del sistema Miga](assets/miga-inventario.jpg)

### WorkMind — portada del sistema

![Portada del sistema WorkMind](assets/workmind-portada.png)

### Hotel NEBULA — sitio web

![Portada del sitio web de Hotel NEBULA](assets/nebula-portada.png)

### AccesoLab — control de laboratorios

![Pantalla de registro del sistema AccesoLab](assets/accesolab-portada.png)

## Tecnologías

- HTML semántico y accesible
- CSS responsivo, enfoque mobile-first, estados de foco y preferencia de movimiento reducido
- JavaScript para navegación móvil, casos de proyecto y validación del formulario
- Activos JPEG locales y documento PDF descargable
- Google Fonts: DM Sans, DM Mono y Playfair Display (requiere conexión para cargarlas)

## Estructura

```text
/
├── index.html
├── README.md
├── assets/       Capturas optimizadas del proyecto Miga
├── css/          Estilos
├── js/           Interacciones y configuración de enlaces
└── docs/         CV PDF
```

## Personalización antes de publicar

1. El correo profesional ya está configurado en `js/config.js`. Agrega ahí tus enlaces de GitHub, LinkedIn y las URLs públicas de repositorio/demo para cada proyecto.
2. El formulario valida nombre, email y mensaje en el navegador y prepara un correo usando `mailto:`. Para recibir mensajes sin depender de una aplicación de correo, conecta un servicio de formularios o un backend.
3. El CV incluido ya muestra tu teléfono y correo en el encabezado. Revisa que los demás datos sigan vigentes antes de compartirlo.
4. Confirma que puedes compartir públicamente las capturas de Miga. Agrega demos o repositorios reales cuando estén disponibles.

Los enlaces a cuentas y demos se mantienen vacíos mientras no se proporcionen URLs verificadas. No se inventaron perfiles ni métricas. En el proyecto Miga, la descripción del caso se limita a la participación y funciones documentadas; stack técnico y enlaces quedan pendientes de confirmar.

## Publicación con GitHub Pages

1. Crea un repositorio público nuevo en GitHub y súbele el contenido de esta carpeta (el `index.html` debe quedar en la raíz).
2. En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. Guarda y espera a que GitHub Pages indique el enlace publicado.

También puedes importar la carpeta como proyecto estático en Netlify o Vercel. No requiere compilación ni comando de build.

## Historial de cambios para el repositorio

Para que el repositorio remoto muestre desarrollo progresivo, crea commits por etapas (por ejemplo: estructura accesible; contenido y proyectos; estilos responsivos e interacciones; documentación y datos finales) y luego súbelos a `main`. No conviertas todos los cambios en un solo commit de carga inicial.

## Accesibilidad y rendimiento

- Navegación por anclas, regiones semánticas, texto alternativo y etiquetas explícitas de formulario.
- Diálogo de proyecto con controles de teclado nativos (`<dialog>`), estado del formulario anunciado y enlaces externos seguros.
- Capturas en JPEG locales; carga diferida en las imágenes de proyecto.
- No usa librerías JavaScript externas.
