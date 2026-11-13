# deploy.ps1
# 1-Click Deployment Script for Oregon Engineering & Manufacturing

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   Starting Deployment Packaging (Hostinger)      " -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

$baseDir = Get-Location
$frontendDir = Join-Path $baseDir "frontend"
$backendDir = Join-Path $baseDir "backend"
$zipName = "deploy_oregon_app_v14.zip"
$zipPath = Join-Path $baseDir $zipName

# Step 1: Clean old zip
if (Test-Path $zipPath) {
    Write-Host "=> Removing old $zipName..." -ForegroundColor Yellow
    Remove-Item -Path $zipPath -Force
}

# Step 2: Build Frontend
Write-Host "=> Building Frontend (React)..." -ForegroundColor Yellow
Set-Location $frontendDir
npm install
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error building frontend. Aborting." -ForegroundColor Red
    Set-Location $baseDir
    exit $LASTEXITCODE
}

# Step 3: Copy Frontend Build to Backend
Write-Host "=> Copying React build to backend/client_build..." -ForegroundColor Yellow
$clientBuildDir = Join-Path $backendDir "client_build"
if (Test-Path $clientBuildDir) {
    Remove-Item -Recurse -Force $clientBuildDir
}
Copy-Item -Path "dist" -Destination $clientBuildDir -Recurse

# Step 4: Compress Backend (Excluding node_modules and .env)
Write-Host "=> Zipping Backend for Hostinger..." -ForegroundColor Yellow
Set-Location $backendDir
Get-ChildItem -Exclude node_modules, .env | Compress-Archive -DestinationPath $zipPath -Force

Set-Location $baseDir

Write-Host ""
Write-Host "==================================================" -ForegroundColor Green
Write-Host "   Success! Deployment Package Ready!             " -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Green
Write-Host "File created: $zipPath" -ForegroundColor White
Write-Host "Now simply upload this file via 'Redeploy' on Hostinger." -ForegroundColor White
Write-Host ""
