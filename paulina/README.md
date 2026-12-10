# Portafolio web profesional — Dora Paulina Díaz Flores

Portafolio personal que funciona como carta de presentación ante reclutadores. Muestra mis proyectos de **desarrollo web**, **bases de datos**, **análisis de datos** y **diseño**, mis habilidades, mi formación en **Ingeniería Informática (ITESI)** y un formulario de contacto con validación.

El diseño usa un tema propio de **gatitos y cerezas**: rojo cereza, rosa y crema, una gatita ilustrada en SVG cuyos ojos siguen el cursor, huellitas como íconos y cerezas en la línea de tiempo.

**Sitio en producción:** _(agregar la URL de GitHub Pages)_
**Repositorio:** _(agregar la URL del repositorio)_

> Proyecto U3 · HTML5, CSS3 y JavaScript sin frameworks.

---

## Capturas de pantalla

| Escritorio | Móvil |
|---|---|
| ![Vista de escritorio con la presentación y la gatita con cerezas](docs/screenshots/escritorio.webp) | ![Vista móvil del portafolio](docs/screenshots/movil.webp) |

| Caso de estudio de Miga (modal) | Validación del formulario |
|---|---|
| ![Modal con la arquitectura, retos y resultados del sistema Miga](docs/screenshots/modal.webp) | ![Formulario de contacto mostrando mensajes de error](docs/screenshots/validacion.webp) |

Vista en tableta: [docs/screenshots/tableta.webp](docs/screenshots/tableta.webp)

---

## Secciones

1. **Inicio (hero):** nombre completo, especialidad, propuesta de valor en dos líneas y botones para descargar el CV en PDF, ir a contacto y abrir GitHub.
2. **Proyectos:** 4 proyectos con imagen, problema resuelto, etiquetas de tecnologías y enlaces. Incluye filtros por área (Desarrollo, Datos, Investigación, Diseño).
   - **Miga:** punto de venta e inventario para panadería, con modal de caso de estudio (arquitectura, retos y resultados).
   - **Panpaupan:** sistema de diseño de mi propia panadería, con modal que muestra la paleta y las decisiones de diseño.
   - **IA y empleo en Guanajuato:** investigación con 200 encuestas y análisis FODA.
   - **Inteligencia de negocios (Programa Delfín):** práctica de visualización en Power BI.
3. **Habilidades:** agrupadas por área (Datos y bases de datos, Desarrollo web, Lenguajes, Redes, Herramientas, Habilidades profesionales), sin barras de porcentaje.
4. **Trayectoria y formación:** Ingeniería Informática en el ITESI, Programa Delfín, Jornada Estatal de Divulgación Científica 2026, servicio social, bachillerato y certificaciones.
5. **Contacto:** formulario con validación del lado del cliente y enlaces a correo, GitHub y LinkedIn.

## Tecnologías empleadas

| Área | Tecnología |
|---|---|
| Estructura | HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dialog`) |
| Estilos | CSS3: variables, Flexbox, Grid, `clamp()` y media queries *mobile-first* |
| Interacción | JavaScript sin dependencias: `IntersectionObserver`, `<dialog>` nativo, Fetch API |
| Ilustraciones | SVG hechos a mano (gatita, cerezas, huellitas) |
| Tipografía | Fraunces y Nunito Sans (Google Fonts) |
| Formulario | Formspree para el envío, con respaldo `mailto:` |
| Despliegue | GitHub Pages |

## Características técnicas

- **Responsivo mobile-first:** estilos base para celular y mejoras a partir de 640 px (tableta) y 960 px (escritorio). Probado en 390, 820 y 1440 px sin desbordamiento horizontal.
- **Accesibilidad:** enlace «Saltar al contenido», texto `alt` en todas las imágenes, `aria-expanded` en el menú, `aria-pressed` en los filtros, mensajes de error con `aria-live`, foco visible, cierre de modales con <kbd>Esc</kbd> y respeto a `prefers-reduced-motion`.
- **Rendimiento:** imágenes en **WebP** (unos 25 KB cada una) con `width` y `height` declarados, `loading="lazy"`, JavaScript con `defer` y sin librerías externas.
- **Validación del formulario:** nombre de al menos 3 letras, correo con formato válido, asunto obligatorio y mensaje de 20 a 1000 caracteres con contador. Incluye un campo trampa contra spam.

## Estructura de archivos

```
Portafolio_pau/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── img/
│       ├── og-cover.jpg
│       └── projects/
│           ├── miga.webp
│           ├── panpaupan.webp
│           ├── ia-empleo.webp
│           └── power-bi.webp
├── docs/
│   ├── CV-Dora-Diaz-Flores.pdf
│   └── screenshots/
├── .nojekyll
└── README.md
```

## Ejecutar en local

No requiere instalación: abre `index.html` en el navegador o usa un servidor local.

```bash
python -m http.server 8000
```

## Despliegue en GitHub Pages

1. Sube los archivos a un repositorio público.
2. Entra a **Settings → Pages**.
3. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda; en uno o dos minutos el sitio queda publicado.

## Autora

**Dora Paulina Díaz Flores** — Ingeniería Informática, Instituto Tecnológico Superior de Irapuato (ITESI)
paulinadf76@gmail.com · [GitHub](https://github.com/paulinadf76-bot)
