$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host "=== Hotspot ==="
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "hotspot.ps1")

if (-not (Test-Path ".\.next")) {
  Write-Host ""
  Write-Host "=== Build ==="
  npm run build
}

Write-Host ""
Write-Host "=== Site on port 3000 ==="
Write-Host "Keep this window open during the meeting."
Write-Host ""
npm start
