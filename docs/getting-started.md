# Empezar a desarrollar Wishlist

## Requisitos

- Node.js compatible con Vite 8 (Node 20.19+ o 22.12+).
- .NET SDK 10.
- Git.

## Ejecutar el frontend

Desde la raíz del repositorio:

```powershell
cd frontend
npm install
npm run dev
```

Vite mostrará la dirección local (normalmente http://localhost:5173).

## Comprobar el backend

En otra terminal, desde la raíz:

```powershell
dotnet restore backend/Wishlist.Api/Wishlist.Api.csproj
dotnet run --project backend/Wishlist.Api/Wishlist.Api.csproj
```

El endpoint de comprobación es `/api/health`.

## Preparar una publicación con un solo sitio

Desde la raíz del repositorio:

```powershell
./scripts/publish-frontend.ps1
dotnet publish backend/Wishlist.Api/Wishlist.Api.csproj -c Release -o ./publish
```

El script compila React y copia los archivos generados a `backend/Wishlist.Api/wwwroot`. El resultado de `dotnet publish` contiene el backend y la interfaz estática.

## Conexión a SQL Server

Configura la cadena mediante una variable de entorno, por ejemplo:

```powershell
$env:ConnectionStrings__Wishlist = "Server=...;Database=...;User Id=...;Password=...;Encrypt=True;TrustServerCertificate=False"
```

No guardes credenciales reales en GitHub. Usa las variables seguras del panel de alojamiento.

## Nota sobre los datos

La interfaz actual es una demostración local. Los productos nuevos, cambios de estado y notas quedan guardados en el navegador actual. No se sincronizan con el servidor hasta implementar autenticación, endpoints CRUD y migraciones de base de datos.
