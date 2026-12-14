# Decisiones técnicas de Wishlist

## Arquitectura elegida

Wishlist se mantendrá como una aplicación estática y local-first:

- **Frontend:** React + TypeScript + Vite.
- **Estilos:** Tailwind CSS 4 y CSS propio para la identidad visual, los temas y los efectos.
- **Componentes:** componentes propios y pequeñas bibliotecas de código abierto cuando aporten valor real.
- **Animaciones:** Motion, respetando `prefers-reduced-motion`.
- **Iconos:** Lucide.
- **Persistencia local:** `localStorage` del navegador.
- **Respaldos:** exportación e importación manual de JSON.
- **Hosting:** GitHub Pages para servir los archivos estáticos.

## Por qué no hay cuenta, backend ni base de datos

El objetivo es mantener el costo en cero y reducir mantenimiento. Una wishlist personal no requiere autenticar usuarios ni operar un servidor si los datos solo necesitan vivir en el navegador del propietario.

## Consecuencias y límites

- Los datos se guardan en el navegador y dispositivo donde se editan.
- No existe sincronización automática entre dispositivos ni entre visitantes.
- Borrar los datos del sitio desde el navegador puede eliminar la lista. La exportación JSON permite crear respaldos manuales.
- Los enlaces de productos incluyen una copia de la información pública de esa ficha en el fragmento de URL. Las notas personales se excluyen. Cualquier persona con el enlace puede ver la información incluida.
- No hay privacidad por cuenta, permisos de edición multiusuario ni colecciones privadas alojadas en servidor.
- Las imágenes se referencian por URL externa; el respaldo JSON no descarga ni incorpora los archivos originales.
- Las colecciones seguirán siendo locales y su administración avanzada se implementará en el frontend.

## Publicación

El repositorio público se publica con GitHub Pages y GitHub Actions. Vite usa `/Wishlist/` como base en compilaciones de producción y `/` durante el desarrollo local.

GitHub Pages está disponible con GitHub Free en repositorios públicos. La página publicada es pública y está sujeta a los límites y condiciones oficiales del servicio. No se debe tratar como almacenamiento privado ni como plataforma de transacciones.
