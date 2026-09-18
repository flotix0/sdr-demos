$ErrorActionPreference = "Continue"
$Port = 3000

$wifi = Get-NetAdapter -Physical | Where-Object {
  $_.InterfaceDescription -match "Wi-Fi|Wireless|802.11"
} | Select-Object -First 1
if ($wifi -and $wifi.Status -ne "Up") {
  Write-Host "Enabling Wi-Fi adapter..."
  try { Enable-NetAdapter -Name $wifi.Name -Confirm:$false } catch {}
}

try {
  New-NetFirewallRule -DisplayName "sdr-demos TCP 3000" -Direction Inbound -Protocol TCP -LocalPort $Port -Action Allow -Profile Any -ErrorAction Stop | Out-Null
} catch {}

Write-Host "Opening Mobile Hotspot settings."
Write-Host "Turn the switch ON. Optional: set name SDR-demo, password sdrdemo25 (Windows remembers it)."
Start-Process "ms-settings:network-mobilehotspot"
Start-Sleep -Seconds 2

$hotspotIp = Get-NetIPAddress -AddressFamily IPv4 |
  Where-Object { $_.IPAddress -like "192.168.137.*" -or $_.IPAddress -like "192.168.2.*" } |
  Select-Object -First 1 -ExpandProperty IPAddress

Write-Host ""
Write-Host "========================================"
Write-Host "  1. Phone Wi-Fi: the hotspot name from Settings"
Write-Host "  2. Phone site:  http://$(if ($hotspotIp) { $hotspotIp } else { '192.168.137.1' }):$Port"
Write-Host "  3. Laptop:      http://localhost:$Port"
Write-Host "========================================"
Write-Host ""
Write-Host "Turn off Clash/VPN if the phone cannot open the site."
