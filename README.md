# Los Tuchos Baguettes · "Awesome Since 2009"

Sitio estático con HTML5, Tailwind CSS (CDN) + `css/styles.css` y JavaScript puro.

## Ejecutar
- En Replit: proyecto estático, ejecutar `python3 -m http.server 8000` y abrir la vista web.
- Local: abrir `index.html` (o usar cualquier servidor estático).

## Estructura
- `index.html` · estructura semántica y secciones
- `css/styles.css` · estilos complementarios (tarjetas, pestañas, formulario, safe areas)
- `js/script.js` · menú de 8 categorías (datos en `MENU`), hamburguesa, formulario, animaciones
- `assets/img/` · imágenes provisionales: `baguette.jpg`, `papas-rellenas.jpg`, `hamburguesa.jpg`, `bebidas.jpg`, `local.jpg`, `logo-cucei.png`

## Personalizar
- **Fotos:** reemplaza los archivos de `assets/img/` conservando el nombre (o cambia el `src` en `index.html`; cada `<img>` tiene un comentario `REEMPLAZAR`).
- **Logo CUCEI:** sustituye `assets/img/logo-cucei.png` por el logotipo oficial.
- **Datos del alumno:** edita los textos `[ESCRIBIR ...]` en el `<footer>` de `index.html`.
- **Precios/productos:** edita el objeto `MENU` en `js/script.js`.

## Formulario
Valida en el navegador y muestra confirmación visual. No hay backend: la solicitud no se envía al restaurante. Para integrarlo, agrega la llamada (`fetch`) en el evento `submit` de `js/script.js`.
