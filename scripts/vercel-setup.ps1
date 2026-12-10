# Configuration Vercel automatique : lie le projet, envoie les variables, déploie.
# Usage : depuis le dossier du site, dans PowerShell :  .\scripts\vercel-setup.ps1
# Prérequis : compte Vercel. Le script ouvre la connexion au besoin.
param(
  [string]$SiteUrl = 'https://gedusnetworks-senegal.org',
  [string]$FormEndpoint = '',
  [string]$GoogleVerif = '',
  [string]$BingVerif = '',
  [switch]$SansDeploiement
)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host '1/4 Connexion Vercel...'
npx --yes vercel@latest whoami 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { npx --yes vercel@latest login }

Write-Host '2/4 Liaison du projet (nom : gedus-senegal)...'
npx --yes vercel@latest link --yes --project gedus-senegal

$vars = [ordered]@{
  PUBLIC_SITE_URL                 = $SiteUrl
  PUBLIC_FORM_ENDPOINT            = $FormEndpoint
  PUBLIC_GOOGLE_SITE_VERIFICATION = $GoogleVerif
  PUBLIC_BING_SITE_VERIFICATION   = $BingVerif
}
Write-Host '3/4 Variables d environnement (production, preview, development)...'
foreach ($k in $vars.Keys) {
  $v = $vars[$k]
  if ([string]::IsNullOrWhiteSpace($v)) { Write-Host "  - $k : vide, ignorée"; continue }
  foreach ($env in 'production', 'preview', 'development') {
    npx --yes vercel@latest env rm $k $env --yes 2>$null | Out-Null
    $v | npx --yes vercel@latest env add $k $env | Out-Null
  }
  Write-Host "  - $k : enregistrée"
}

if ($SansDeploiement) { Write-Host '4/4 Déploiement ignoré.'; exit 0 }
Write-Host '4/4 Déploiement en production...'
npx --yes vercel@latest deploy --prod --yes
Write-Host 'Terminé. Pour le build automatique à chaque push : Vercel > Project > Settings > Git > Connect Git Repository.'
