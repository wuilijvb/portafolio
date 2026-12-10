# Portafolio de Joel Guillermo Villanueva Bustos

Portafolio profesional de un estudiante de Ingeniería en Informática del Instituto Tecnológico Superior de Irapuato (ITESI). Presenta proyectos académicos de desarrollo web, aplicaciones móviles y electrónica, además de formación y un CV descargable.

- [Sitio publicado en GitHub Pages](https://wuilijvb.github.io/portafolio/)
- [CV en PDF](docs/cv-joel-villanueva.pdf)

## Proyectos

| Proyecto | Tecnologías | Material |
| --- | --- | --- |
| Miga · Punto de venta | PHP, SQLite, JavaScript | [Código original](https://github.com/wuilijvb/Panaderia/tree/entrega-planeacion) · [Caso de estudio](https://wuilijvb.github.io/portafolio/docs/miga.html) · [Demo de caja](https://wuilijvb.github.io/portafolio/demos/miga.html) |
| Agenda de contactos | C#, .NET MAUI, XAML | [Pantalla original y lógica](proyectos/agenda/) · [Demo web](https://wuilijvb.github.io/portafolio/demos/agenda.html) |
| Monitor de nivel | Arduino, C++, ultrasonido | [Sketch](proyectos/monitor-nivel/) · [Simulador](https://wuilijvb.github.io/portafolio/demos/nivel.html) |

Las demostraciones web usan datos ficticios. La captura de Miga corresponde a una venta realizada en una copia de prueba del proyecto PHP.

## Capturas

![Presentación del portafolio y catálogo de proyectos en escritorio](docs/capturas/escritorio.webp)

<img src="docs/capturas/movil.webp" width="280" alt="Presentación y navegación del portafolio en móvil">

| Tablero de Miga | Agenda de contactos | Simulador de nivel |
| --- | --- | --- |
| ![Captura del tablero de Miga con un ticket de prueba](assets/miga.webp) | ![Demo de la agenda con formulario de edición](assets/agenda.webp) | ![Simulador del monitor de nivel con la alerta activa](assets/nivel.webp) |

## Estructura y ejecución

- `index.html` reúne la presentación, los proyectos, las habilidades, la formación y el contacto.
- `assets/` contiene las capturas WebP y el icono.
- `css/` contiene los estilos responsivos del portafolio y las demos.
- `js/` contiene la validación, el modal y las interacciones de las demos.
- `docs/` contiene el CV, la ficha de Miga y las capturas del sitio.
- `demos/` contiene las páginas interactivas de los proyectos.
- `proyectos/` contiene el código académico de la agenda y del monitor.

El portafolio se sirve como HTML, CSS y JavaScript sin dependencias. Puedes abrir `index.html` en un navegador o ejecutar `python -m http.server 8000` desde la raíz y visitar `http://localhost:8000`. GitHub Pages publica la raíz de la rama `main`.

El formulario valida nombre, correo y mensaje en el navegador y prepara un borrador con `mailto:`. El visitante lo envía desde su aplicación de correo.

## Verificación y referencias

Pruebas en anchos de 320, 390, 768 y 1366 píxeles. Se verificó el modal con teclado, la validación del formulario, la descarga del documento y las interacciones de las demos.

Referencias de diseño revisadas para la entrega. [Tobias van Schneider](https://vanschneider.com/) · [Bruno Simon](https://bruno-simon.com/) · [Brittany Chiang](https://brittanychiang.com/).
