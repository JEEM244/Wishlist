# Wishlist

Wishlist es una web personal para guardar productos, organizarlos en categorías y colecciones, consultar sus fichas y compartir referencias. La identidad visual usa una base gris/plata, temas adaptables y animaciones moderadas.

## Estado de esta primera entrega

La interfaz inicial ya permite:

- Explorar un catálogo de ejemplo y cambiar entre tema oscuro y claro.
- Buscar por nombre, categoría, tienda y descripción.
- Filtrar por estado y prioridad, y ordenar por precio o fecha.
- Abrir fichas con galería, ampliación de imagen, precios, envío, tienda, especificaciones y notas personales.
- Cambiar estado y prioridad manualmente.
- Agregar y eliminar productos.
- Ver colecciones de ejemplo.
- Compartir una referencia mediante las opciones del navegador.

**Importante:** esta primera versión es una demostración local. Los cambios se guardan en el almacenamiento del navegador actual; todavía no se sincronizan entre dispositivos ni visitantes. Los productos iniciales y sus precios son datos de ejemplo, no cotizaciones verificadas. La importación automática, cuentas, privacidad real, API CRUD y persistencia SQL se desarrollarán en siguientes etapas.

## Tecnologías

- React 19 + TypeScript + Vite 8.
- Tailwind CSS 4 y CSS propio para el sistema visual.
- Motion para las transiciones.
- ASP.NET Core sobre .NET 10 LTS.
- Entity Framework Core 10 y SQL Server como persistencia prevista.

## Ejecutar localmente

Consulta [docs/getting-started.md](docs/getting-started.md).

## Publicación en un solo sitio ASP.NET

El script `scripts/publish-frontend.ps1` instala dependencias, compila React y copia `frontend/dist` a `backend/Wishlist.Api/wwwroot`. Después se puede publicar el proyecto ASP.NET Core. Esto mantiene el frontend y la API bajo el mismo sitio.

## Decisiones y limitaciones del alojamiento gratuito

Consulta [docs/technical-decisions.md](docs/technical-decisions.md). El plan gratuito considerado tiene límites de recursos y no debe tratarse como alojamiento de producción garantizado. Antes de publicar hay que confirmar las condiciones vigentes del proveedor, solicitar HTTPS y configurar secretos mediante variables de entorno.
