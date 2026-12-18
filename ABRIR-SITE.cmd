@echo off
REM Atalho para abrir a pagina de vendas localmente, sem Vercel.
REM Uso: de dois cliques neste arquivo. Ate o navegador abrir em http://localhost:5173
cd /d "%~dp0"
start "" http://localhost:5173
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0iniciar-site.ps1"
