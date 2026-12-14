# Decisiones técnicas iniciales

## Arquitectura

- **Frontend:** React + TypeScript + Vite.
- **Estilos:** Tailwind CSS 4 como base y CSS propio para identidad visual, temas y efectos.
- **Componentes:** piezas propias pequeñas; integrar shadcn/ui y otros proyectos de código abierto cuando aporten valor real.
- **Animaciones:** Motion para interacciones y transiciones. Respetar `prefers-reduced-motion`.
- **Backend:** ASP.NET Core en .NET 10 LTS.
- **Persistencia prevista:** SQL Server mediante Entity Framework Core 10.
- **Despliegue previsto:** compilar React y servir los archivos estáticos desde el mismo sitio ASP.NET, evitando necesitar dos sitios distintos.

## Por qué .NET 10

Se eligió .NET 10 por ser una versión LTS activa y más estable como base de largo plazo que una versión STS recién publicada.

## Por qué SQL Server

El proveedor gratuito considerado ofrece una base de datos SQL Server, además de PostgreSQL y MySQL. SQL Server se integra directamente con Entity Framework Core. La decisión se puede revisar si el proveedor elegido cambia sus condiciones o si aparece una alternativa gratuita más conveniente.

## Estado real de la primera entrega

- La interfaz permite explorar productos, buscar, filtrar, ordenar, abrir fichas, actualizar estado/prioridad/notas, agregar productos y eliminar productos.
- Los datos de la interfaz se guardan en el almacenamiento local del navegador.
- Los datos iniciales son ejemplos, no precios ni existencias verificados.
- La API incluye un endpoint de salud y los modelos de datos iniciales. Todavía no hay endpoints de administración, autenticación, migraciones ni sincronización con SQL Server.
- La importación desde enlaces es una referencia manual por ahora; no se extrae información de las tiendas.
- La vista 360° queda reservada para productos que tengan una secuencia real de imágenes.
- El historial, restauración, respaldos automáticos, notificaciones por correo y estadísticas de visitantes aún no están implementados.

## Alojamiento gratuito considerado

La página del plan gratuito de MonsterASP.NET anuncia un sitio, 5 GB de almacenamiento web, 256 MB de RAM y una base de datos de 1 GB. También informa que el tráfico es limitado, que el plan gratis no incluye copias automáticas diarias ni correo saliente y que HTTPS requiere solicitar activación. Son condiciones del proveedor que deben confirmarse al crear la cuenta y antes de publicar.

El alojamiento gratuito se presenta como entorno de prueba y aprendizaje, no como garantía de disponibilidad para producción.
