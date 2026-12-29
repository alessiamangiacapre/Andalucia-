# Andalucía Experience

Sitio estático sobre experiencias y viajes por Andalucía. La web está en español por defecto y permite cambiar al inglés con el selector ES / EN; la preferencia se conserva entre páginas.

## Páginas

- `index.html`: portada y destinos destacados.
- `destinos/sevilla.html`: recorridos, experiencias y consejos para Sevilla.
- `destinos/cadiz.html`: Cádiz, rutas por los Pueblos Blancos y consejos para recorrer la sierra.
- `destinos/malaga.html`: ciudad, costa y escapadas desde Málaga.
- `destinos/granada.html`: itinerarios por Granada y recomendaciones para la Alhambra.
- `destinos/jerez.html`: bodegas, caballos, flamenco y ruta del Marco de Jerez.

Las páginas de destinos comparten su diseño y contenido bilingüe desde `css/destination.css` y `js/destination.js`. Las portadas usan fotos locales de `foto/` y otras imágenes identificativas de cada ciudad; cambian automáticamente cada tres segundos y tienen un control para pausar/reanudar. Las guías también incluyen experiencias con fotos, texto alternativo y créditos/licencias cuando corresponde, además de joyas locales y consejos prácticos en español e inglés. Los itinerarios son propuestas orientativas: comprueba horarios, entradas, transporte y condiciones locales antes de viajar.

## Desarrollo

Abre `index.html` en un navegador o publica el proyecto en GitHub Pages. No requiere instalación de dependencias ni servidor.

La agenda de `experiencias.html` obtiene sus datos de Google Sheets. Los gráficos publicados bajo la tabla cuentan las experiencias de ese mismo listado por ciudad y por día; Google puede tardar en reflejar los cambios del documento. En móviles, las versiones adaptadas de los gráficos se calculan directamente con los datos de la agenda.
