$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$frontendPath = Join-Path $repoRoot "frontend"
$wwwRoot = Join-Path $repoRoot "backend/Wishlist.Api/wwwroot"

Write-Host "Instalando dependencias y compilando React..." -ForegroundColor Cyan
Push-Location $frontendPath
try {
    npm install
    npm run build
}
finally {
    Pop-Location
}

if (Test-Path $wwwRoot) {
    Get-ChildItem -Path $wwwRoot -Force | Remove-Item -Recurse -Force
}
else {
    New-Item -ItemType Directory -Path $wwwRoot -Force | Out-Null
}

Copy-Item -Path (Join-Path $frontendPath "dist/*") -Destination $wwwRoot -Recurse -Force
Write-Host "Frontend copiado a backend/Wishlist.Api/wwwroot." -ForegroundColor Green
Write-Host "Publica el backend con: dotnet publish backend/Wishlist.Api/Wishlist.Api.csproj -c Release -o ./publish"
