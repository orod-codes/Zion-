# FMS Backend Server Startup Script
Write-Host "Starting FMS Backend Server..." -ForegroundColor Green
Write-Host ""

# Set environment variables
$env:NODE_ENV = "development"
$env:DB_DIALECT = "sqlite"
$env:DB_NAME = "fms_database"
$env:JWT_SECRET = "your_super_secret_jwt_key_here_change_in_production"

# Try to find Node.js
$nodePaths = @(
    "C:\Program Files\nodejs\node.exe",
    "C:\Program Files (x86)\nodejs\node.exe",
    "$env:APPDATA\npm\node.exe"
)

$nodePath = $null
foreach ($path in $nodePaths) {
    if (Test-Path $path) {
        $nodePath = $path
        break
    }
}

if (-not $nodePath) {
    Write-Host "ERROR: Node.js not found in common locations." -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "Or add Node.js to your system PATH." -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "Using Node.js at: $nodePath" -ForegroundColor Cyan
Write-Host ""

try {
    Write-Host "Starting server..." -ForegroundColor Green
    & $nodePath src/app.js
} catch {
    Write-Host "Error starting server: $($_.Exception.Message)" -ForegroundColor Red
    Read-Host "Press Enter to exit"
}
