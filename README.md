# Wishlist

Wishlist es una página personal para guardar productos, organizarlos en categorías y colecciones, consultar sus fichas y compartir productos mediante enlaces.

## Sin cuentas y sin base de datos

Wishlist funciona como una aplicación estática:

- No tiene registro, inicio de sesión ni perfiles.
- No necesita backend, API ni base de datos.
- Guarda los cambios en el almacenamiento local del navegador (`localStorage`).
- Permite exportar la lista a un archivo JSON y restaurarla en otro navegador.
- Los enlaces compartidos incluyen la información pública de un producto en el propio enlace. Las notas personales no se incluyen.

**Importante:** los datos de `localStorage` solo existen en ese navegador y dispositivo. No se sincronizan automáticamente con otros equipos ni con los datos de otros visitantes. Los enlaces de productos son una forma de compartir una ficha concreta, no un catálogo central sincronizado. La información incluida en un enlace compartido puede verla cualquier persona que tenga ese enlace; no incluyas datos privados en la ficha pública.

## Funciones de la primera versión

- Catálogo con búsqueda, categorías, filtros y ordenamiento.
- Colecciones de ejemplo.
- Fichas de productos con galería, zoom, precios, envío, tienda, especificaciones y notas.
- Prioridad manual y estados.
- Agregar y eliminar productos.
- Tema claro y oscuro.
- Diseño adaptable con animaciones moderadas.
- Respaldo y restauración manual mediante JSON.

Los productos y precios precargados son ejemplos, no cotizaciones verificadas. Las fotos de ejemplo se cargan desde Unsplash; las imágenes agregadas mediante URL también deben seguir disponibles en su sitio de origen.

## Tecnologías

- React + TypeScript + Vite.
- Tailwind CSS y CSS personalizado.
- Motion para transiciones.
- Lucide para iconos.
- GitHub Pages para publicación estática gratuita del repositorio público.

## Ejecutar localmente

```powershell
cd frontend
npm install
npm run dev
```

Para compilar:

```powershell
npm run build
```

## Publicación

El workflow `.github/workflows/deploy.yml` compila el frontend y lo publica en GitHub Pages cada vez que se actualiza `main`.

Para habilitarlo la primera vez, abre **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**. La dirección del proyecto será:

`https://jeem244.github.io/Wishlist/`

El repositorio y la página publicada son públicos. GitHub Pages está disponible en repositorios públicos con GitHub Free; revisa sus límites y condiciones antes de usarlo para otros fines. Consulta [los límites oficiales](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
