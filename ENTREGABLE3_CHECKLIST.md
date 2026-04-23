# Entregable 3 - Checklist Tlalli

Este documento te ayuda a demostrar, punto por punto, que el sitio ya cumple con lo solicitado para la entrega final.

## 1) Diseno adaptable (responsive)
- Se usa `Flexbox` y `Grid` en todo el sitio (`ui.css`, `styles.css`, `map.css`, `auth.css`, `wishlist.css`).
- Hay media queries para movil y tablet.
- Todas las paginas tienen `<meta name="viewport">`.

## 2) Animaciones y transiciones CSS
- Transiciones en botones, cards, menu y secciones destacadas.
- Efectos hover en CTA, tarjetas y botones de navegacion.

## 3) Formularios funcionales HTML5 + validacion JS
- `signup.html`, `login.html`, `contact.html` usan formularios reales con `required`, tipos de campo y restricciones.
- `forms.js` valida:
  - correo valido
  - password robusta
  - longitud minima de nombre y mensaje
- Se muestra feedback al usuario (exito/error).

## 4) Interactividad con JavaScript
- Carruseles y navegacion dinamica en `pueblo.html`.
- Wishlist funcional con agregar/quitar y persistencia local.
- Filtros y busqueda de pueblos en `map.html`.

## 5) Multimedia
- Audio ambiental con controles personalizados en `index.html`.
- Carrusel mixto imagen/video con controles personalizados (play, pausa, adelantar, retroceder) en `pueblo.html`.

## 6) Mapa + geolocalizacion + cercanos
- `map.html` integra mapa SVG interactivo de Mexico.
- Boton "Usar mi ubicacion" con `navigator.geolocation`.
- Muestra estado cercano y recomendaciones cercanas con pueblos y platillo sugerido.

## 7) Graficos interactivos (Canvas/SVG)
- Grafico interactivo Canvas de popularidad de destinos en `index.html`.
- SVG interactivo por estado en `map.html`.

## 8) Base de datos (dump para pruebas locales)
- Se incluye un dump base en `database/tlalli_dump.sql`.
- Listo para importarse en MAMP / phpMyAdmin.

## 9) Que subir al entregable
1. Liga del repositorio GitHub.
2. Archivo SQL dump: `database/tlalli_dump.sql`.
3. (Opcional) Este checklist como evidencia tecnica.

