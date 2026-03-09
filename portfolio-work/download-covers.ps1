# Script pour télécharger les screenshots des nouveaux projets
# Lance ce script depuis le dossier racine du projet : .\download-covers.ps1
# Prérequis : PowerShell 5+ ou PowerShell Core

$projectsDir = ".\public\projects"

$sites = @(
    @{ name = "nad-motivation";  url = "https://nad-motivation.vercel.app/" },
    @{ name = "talia-concept";   url = "https://talia-concept-60.vercel.app/" },
    @{ name = "u-barber";        url = "https://u-barber-website.vercel.app/" },
    @{ name = "divan-grill";     url = "https://divan-grill.vercel.app/" },
    @{ name = "onexone-arena";   url = "https://onexonearena.fr/" },
    @{ name = "kingbrel";        url = "https://kingbrel.com/" }
)

Write-Host "Téléchargement des screenshots..." -ForegroundColor Cyan

foreach ($site in $sites) {
    $outputPath = "$projectsDir\$($site.name).webp"
    
    # API gratuite de screenshot (pas besoin de clé)
    $screenshotUrl = "https://api.screenshotone.com/take?url=$([System.Uri]::EscapeDataString($site.url))&format=webp&viewport_width=1280&viewport_height=900&full_page=false"
    
    # Fallback : utilise l'API microlink si screenshotone échoue
    $microlinkUrl = "https://api.microlink.io/screenshot?url=$([System.Uri]::EscapeDataString($site.url))&type=jpeg&overlay.browser=false&viewport.width=1280&viewport.height=900"
    
    Write-Host "  → $($site.name) ..." -NoNewline
    
    try {
        # Option simple : screenshot via microlink (gratuit, pas de clé)
        $apiUrl = "https://api.microlink.io/?url=$([System.Uri]::EscapeDataString($site.url))&screenshot=true&meta=false&embed=screenshot.url"
        $response = Invoke-RestMethod -Uri $apiUrl -Method GET -TimeoutSec 20
        
        if ($response.data.screenshot.url) {
            Invoke-WebRequest -Uri $response.data.screenshot.url -OutFile $outputPath
            Write-Host " ✓" -ForegroundColor Green
        } else {
            Write-Host " ✗ (pas de screenshot disponible)" -ForegroundColor Yellow
        }
    } catch {
        Write-Host " ✗ Erreur: $_" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Terminé ! Vérifie le dossier public/projects/" -ForegroundColor Green
Write-Host "Tu peux aussi ajouter manuellement des screenshots .webp/.png dans ce dossier." -ForegroundColor Gray
