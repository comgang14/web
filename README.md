# Landing Comercializadora GANG
## Ver en tu computadora
Abre `index.html` con doble clic. Para probar con servidor: `python -m http.server 8000` y abre http://localhost:8000.
## Publicar
Sube TODO el contenido de esta carpeta a la raíz del hosting (cPanel, Netlify, Vercel, GitHub Pages). No necesita compilar.
## Completar antes de publicar (busca `PENDIENTE`)
- `assets/img/`: fotos en WebP (máx. 1920 px). Hero: `--hero-img:url(../assets/img/hero.webp)` en `css/hero.css`. Galería: reemplaza los `<figure class="ph">` de `index.html`. Video: `data-video="assets/video/x.mp4"`.
- `js/formulario.js`: pon el correo en `EMAIL`. FormSubmit pide confirmar ese correo en el primer envío.
- `js/pixel.js`: pon el ID en `PIXEL_ID`.
- Razón social, RUC, horario, correo y reseñas en `index.html`, `terminos.html` y `libro-reclamaciones.html`.
- `og:image`/`og:url` con la URL real del dominio.
Revisa los textos legales con un abogado antes de publicar.

## Landings secundarias, guías y SEO
- Páginas: 10 landings (productos, servicios, asesoría, accesorios para puentes), `blog.html` y 4 guías. Todas llevan la columna lateral con información del negocio.
- Imágenes: cada espacio muestra su medida y nombre de archivo. Guarda el WebP en `assets/img/` con ESE nombre y la página lo toma sola, sin tocar el código. Medidas: principal 1200x630, detalle 1024x684, portada de catálogo 240x340.
- Cambia `https://TU-DOMINIO.pe` por tu dominio en todos los `.html`, `sitemap.xml` y `robots.txt`.
- Las guías son técnica general: valídalas con el dueño. Envía `sitemap.xml` a Google Search Console.

## Imágenes referenciales
Todas las imágenes de `assets/img/` son ilustraciones referenciales (dicen "Imagen referencial"). Para cambiarlas por fotos reales, guarda tu WebP con el mismo nombre y medida: `card-*.webp` 640x480 (tarjetas), `hero.webp` 1000x750, `gal-1..6.webp` 800x600, `*-principal.webp` 1200x630, `*-detalle-1/2.webp` 1024x684, `catalogo-portada.webp` 240x340.
