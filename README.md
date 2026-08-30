# Sistema de Supermercado — Carrito de Compras

Proyecto sencillo de ejemplo que implementa un carrito de compras en el navegador usando HTML, CSS y JavaScript. Ideal para aprender a manipular el DOM, manejar eventos y persistir el carrito en el almacenamiento local (localStorage).

## Captura
(Agregar aquí una captura/preview si deseas)

## Características
- Mostrar productos disponibles.
- Añadir productos al carrito.
- Mostrar lista de items en el carrito con cantidades.
- Calcular total de productos y total a pagar.
- Vaciar el carrito.
- Persistencia básica usando localStorage (si está implementada en `js/main.js`).

## Estructura del proyecto
- index.html — Página principal con la UI.
- css/style.css — Estilos del proyecto.
- js/main.js — Lógica del carrito (añadir, eliminar, mostrar totales, persistencia).
- (opcionales) assets/ — Imágenes u otros recursos estáticos.

Ejemplo de estructura:
```
Sistema-de-Supermercado/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
└─ README.md
```

## Tecnologías
- HTML
- CSS
- JavaScript (Vanilla)

## Instalación y uso
1. Clona el repositorio:
   git clone https://github.com/JuanaCa19/Sistema-de-Supermercado.git

2. Abre `index.html` en tu navegador:
   - Puedes abrir el archivo directamente (doble clic) o servirlo localmente.
   - Para servirlo con Python (puede ayudar en algunas funcionalidades relacionadas con rutas/archivos):
     - Python 3: `python -m http.server 8000`
     - Luego abre: `http://localhost:8000`

   - O usa una extensión como Live Server en VS Code.

3. Interactúa con la interfaz:
   - Agrega productos al carrito, modifica cantidades (si la UI lo soporta) y vacía el carrito con el botón “Limpiar Carrito”.

## Personalización
- Productos: Si los productos están definidos en `js/main.js`, edítalos ahí para cambiar nombre, precio o imagen.
- Estilos: Modifica `css/style.css` para adaptar colores y layout.
- Persistencia avanzada: Puedes conectar la app a una API o usar IndexedDB si necesitas almacenar más datos.

## Buenas prácticas y mejoras sugeridas
- Añadir validación de cantidades y manejo de errores.
- Implementar eliminación individual de un producto del carrito.
- Añadir búsqueda y filtrado de productos.
- Implementar paginación o categorías.
- Añadir tests (puedes usar Jest para lógica de carrito si la separas en módulos).

## Cómo colaborar
- Crear un "issue" para proponer cambios o reportar errores.
- Abrir un pull request con una descripción clara y pruebas (si aplican).

## Licencia
Por defecto no se incluye una licencia. Si quieres, puedo agregar una licencia (por ejemplo MIT) al repositorio.

## Contacto
Autor: JuanaCa19 (GitHub)
- URL del repo: https://github.com/JuanaCa19/Sistema-de-Supermercado
