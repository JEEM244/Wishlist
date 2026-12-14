# Empezar a desarrollar Wishlist

## Requisitos

- Node.js compatible con Vite 8 (Node 20.19+ o 22.12+).
- Git.

## Ejecutar localmente

Desde la raíz del repositorio:

```powershell
cd frontend
npm install
npm run dev
```

Vite mostrará la dirección local (normalmente http://localhost:5173).

## Compilar para producción

Desde `frontend`:

```powershell
npm run build
npm run preview
```

Los archivos listos para publicar se generan en `frontend/dist`.

## Publicar en GitHub Pages

1. Abre el repositorio `JEEM244/Wishlist`.
2. Entra en **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Guarda los cambios.
5. Cada actualización de `main` compilará y publicará la web mediante el workflow `.github/workflows/deploy.yml`.

La dirección prevista es `https://jeem244.github.io/Wishlist/`.

## Datos, privacidad y respaldos

- Los productos se guardan en `localStorage` del navegador actual.
- Borrar los datos del sitio desde el navegador puede borrar también la Wishlist. Exporta respaldos JSON con regularidad.
- Para mover los productos a otro dispositivo, usa **Administrar → Exportar respaldo** y luego **Restaurar JSON** en el otro navegador.
- Compartir un producto genera un enlace que contiene sus datos visibles. Las notas personales se excluyen del enlace.
- No hay cuenta, servidor, sincronización entre dispositivos, permisos privados ni respaldo automático.
