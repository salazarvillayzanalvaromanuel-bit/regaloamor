# ARIVARO · una sorpresa para Ariana

Abre `index.html` para recorrer la sorpresa:

1. Escribe la clave `AA21` con el teclado en pantalla o el teclado físico.
2. En la felicitación, toca cualquier parte para continuar.
3. En el buscador ARIVARO, escribe una palabra, abre una noticia o elige una sección desde «Explora nuestros espacios» o el menú de aplicaciones de la esquina superior derecha:
   - Las seis tarjetas de «Noticias ARIVARO» abren una ventana con imagen, fecha, autor y texto. Sus contenidos se pueden editar en el arreglo `NEWS_STORIES` de `js/app.js`.
   - «Nuestro Tiempo», «Distancia» y «Razones» son accesos directos a esas secciones.
   - `love`: recuerdos con fotos y frases, en formato de diapositivas.
   - `carta`: una carta de cumpleaños.
   - `musica`: reproductor para las canciones incluidas.
   - `universo`: abre la galaxia interactiva.
   - `sentimiento`: una pantalla romántica con corazones flotantes y una lluvia de corazones al tocar el botón 💖.
   - `tiempo`: contadores en tiempo real desde el 21 de octubre de 2026 y hasta el cumpleaños del 20 de diciembre.
   - `distancia`: mapa animado entre Jicamarca y Villa Rica; pulsa «Acortar distancia» para reunir los puntos.
   - `razones`: seis listones con razones y un séptimo que forma un corazón al final.

«Gmail» e «Imágenes» en la barra superior son etiquetas decorativas y no abren páginas. El menú de aplicaciones junto al perfil conserva los accesos funcionales, incluidos Gmail y las imágenes.

La clave solo es una pantalla de entrada: como la página funciona en el navegador sin servidor, no protege archivos ni sustituye una contraseña de seguridad.

## Archivos del proyecto

- `index.html`: estructura y punto de entrada.
- `css/styles.css`: diseño adaptable a móvil.
- `js/config.js`: nombre, edad, frases, canciones y deseos personalizables.
- `js/app.js`: pantallas, búsqueda, navegación y reproductores.
- `js/galaxy.js`: escena y animaciones 3D del universo.
- `fotos/`, `musica/` y `audio/`: recursos multimedia. El buscador usa `fotos/fondonavegador.jpg`, la pantalla de música `fotos/fondomusica.jpg` y la carta usa `fotos/fondocarta.jpg` como textura de papel.

La presentación muestra 11 recuerdos y sus frases, asociando cada elemento de `LOVE_PHOTOS` en `js/app.js` con la frase de la misma posición en `S` en `js/config.js`. Si agregas o cambias fotos, actualiza esa lista. Las canciones se leen desde `musica/`; sus portadas se indican con `cover` en `js/config.js`. Para añadir otra, agrega una entrada a la lista de `renderMusic()` en `js/app.js`.

Las frases de «Nuestro Tiempo» se pueden ampliar en `TIME_PHRASES` dentro de `js/app.js`. Sus fechas se calculan con la hora local del dispositivo.

La galaxia y las fuentes externas requieren conexión a internet. Si una foto no carga durante la presentación, aparecerá un recuadro indicando el nombre de la foto que falta.
