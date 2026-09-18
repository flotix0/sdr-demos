$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$cloudflared = Get-Command cloudflared -ErrorAction SilentlyContinue
if (-not $cloudflared) {
  Write-Host "cloudflared is not installed."
  Write-Host "Install: winget install --id Cloudflare.cloudflared"
  exit 1
}

$portBusy = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
if (-not $portBusy) {
  if (-not (Test-Path ".\.next")) {
    Write-Host "=== Build ==="
    npm run build
  }
  Write-Host "=== Starting site ==="
  Start-Process -FilePath "npm" -ArgumentList "start" -WorkingDirectory (Get-Location)
  $ready = $false
  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Seconds 1
    if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) {
      $ready = $true
      break
    }
  }
  if (-not $ready) {
    Write-Host "Port 3000 did not open. Start the site with npm start, then run this again."
    exit 1
  }
}

Write-Host ""
Write-Host "=== Tunnel ==="
Write-Host "Send the https://*.trycloudflare.com link to the client."
Write-Host "On the laptop keep http://localhost:3000 for the admin."
Write-Host "Keep this window open. If the link does not appear, turn off Clash/VPN."
Write-Host ""
cloudflared tunnel --url http://127.0.0.1:3000
