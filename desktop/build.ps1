$ErrorActionPreference = 'Stop'

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$PythonEnv = Join-Path $ProjectRoot '.venv-desktop'
$PythonExe = Join-Path $PythonEnv 'Scripts\python.exe'
$OutputDirectory = Join-Path $ProjectRoot 'release'
$WorkDirectory = Join-Path $ProjectRoot 'build\pyinstaller'

Set-Location $ProjectRoot

if (-not (Test-Path $PythonExe)) {
    python -m venv $PythonEnv
    if ($LASTEXITCODE -ne 0) { throw 'Nao foi possivel criar o ambiente Python.' }
}

& $PythonExe -m pip install -r requirements-desktop.txt
if ($LASTEXITCODE -ne 0) { throw 'Nao foi possivel instalar as dependencias de empacotamento.' }

npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'O build do jogo falhou.' }

& $PythonExe -m PyInstaller `
    --noconfirm `
    --clean `
    --onefile `
    --windowed `
    --name Iuna `
    --icon (Join-Path $ProjectRoot 'public\icons\iuna.ico') `
    --add-data "$(Join-Path $ProjectRoot 'dist');game" `
    --collect-all webview `
    --hidden-import webview.platforms.edgechromium `
    --specpath $WorkDirectory `
    --distpath $OutputDirectory `
    --workpath $WorkDirectory `
    (Join-Path $PSScriptRoot 'app.py')
if ($LASTEXITCODE -ne 0) { throw 'O empacotamento do executavel falhou.' }

Write-Host "Aplicativo criado: $(Join-Path $OutputDirectory 'Iuna.exe')"
