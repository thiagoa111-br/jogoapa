param(
    [string]$GodotExe = "$env:LOCALAPPDATA\IunaBuilder\Godot\engine\Godot_v4.8-stable_win64.exe",
    [string]$Output = "..\release\IunaNextGen.exe"
)

$ErrorActionPreference = 'Stop'
$Project = $PSScriptRoot
if (-not (Test-Path -LiteralPath $GodotExe)) { throw "Godot 4.8 not found: $GodotExe" }
$resolvedOutput = [IO.Path]::GetFullPath((Join-Path $Project $Output))
$outputDirectory = Split-Path -Parent $resolvedOutput
New-Item -ItemType Directory -Force -Path $outputDirectory | Out-Null

Push-Location $Project
try {
    & $GodotExe --headless --editor --path $Project --import --quit
    if ($LASTEXITCODE -ne 0) { throw 'Godot import failed.' }
    & $GodotExe --headless --path $Project --export-release 'Windows Desktop' $resolvedOutput
    if ($LASTEXITCODE -ne 0) { throw 'Windows export failed.' }
} finally {
    Pop-Location
}

Write-Host "Windows executable ready: $resolvedOutput"
