# INSYNC MEDIA — Email signature builder
# Usage:  .\build-signature.ps1 -PhotoPath "C:\path\to\photo.jpg"
#
# Reads signature.html, embeds the photo as base64, and writes
# signature-final.html ready to paste into Outlook.

param(
    [Parameter(Mandatory=$true)]
    [string]$PhotoPath
)

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$templatePath = Join-Path $scriptDir "signature.html"
$outputPath = Join-Path $scriptDir "signature-final.html"

if (-not (Test-Path $templatePath)) {
    Write-Error "Template not found: $templatePath"
    exit 1
}
if (-not (Test-Path $PhotoPath)) {
    Write-Error "Photo not found: $PhotoPath"
    exit 1
}

# Detect MIME type from extension
$ext = [System.IO.Path]::GetExtension($PhotoPath).ToLower().TrimStart('.')
$mime = switch ($ext) {
    "jpg"  { "image/jpeg" }
    "jpeg" { "image/jpeg" }
    "png"  { "image/png" }
    "webp" { "image/webp" }
    default { "image/jpeg" }
}

# Encode photo
$bytes = [System.IO.File]::ReadAllBytes($PhotoPath)
$base64 = [Convert]::ToBase64String($bytes)
$dataUri = "data:$mime;base64,$base64"

# Inject into template
$html = Get-Content $templatePath -Raw -Encoding UTF8
$html = $html.Replace("PHOTO_BASE64_PLACEHOLDER", $dataUri)

# Write final signature
[System.IO.File]::WriteAllText($outputPath, $html, [System.Text.UTF8Encoding]::new($false))

$sizeKB = [math]::Round((Get-Item $outputPath).Length / 1KB, 1)
Write-Host ""
Write-Host "Built: $outputPath ($sizeKB KB)" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Open signature-final.html in a browser to preview"
Write-Host "  2. Select all (Ctrl+A), copy (Ctrl+C)"
Write-Host "  3. In Outlook: File > Options > Mail > Signatures > New"
Write-Host "  4. Paste into the editor (Ctrl+V), save"
Write-Host ""
Write-Host "If image breaks in Outlook desktop, see INSTALL.md for the file-based fallback."
