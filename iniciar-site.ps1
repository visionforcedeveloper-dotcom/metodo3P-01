# Abre o site localmente (servidor de desenvolvimento do Vite).
# Uso:  powershell -NoProfile -ExecutionPolicy Bypass -File .\iniciar-site.ps1
$root = $PSScriptRoot
$nodeDir = Join-Path $root '.tools\node-v20.18.1-win-x64'
$cli = Join-Path $nodeDir 'node_modules\npm\bin\npm-cli.js'
$exe = Join-Path $nodeDir 'node.exe'
$env:Path = "$nodeDir;$env:Path"
Write-Output 'Abrindo o site em http://localhost:5173 (Ctrl+C no terminal para encerrar)...'
& $exe $cli run dev
