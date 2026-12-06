<#
.SYNOPSIS
  Owner-approved 1-command GitHub repository initializer & publisher for
  tianyu-ai-visibility-benchmarks.
.DESCRIPTION
  Runs de-identification verification first, initializes git, commits all files,
  and creates + pushes the public repository under the authenticated gh account (lsyu9).
  Review all files before executing.
#>
param(
  [string]$RepoName = "tianyu-ai-visibility-benchmarks",
  [string]$Visibility = "public"
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $RepoRoot

Write-Host "1. Running 4-layer de-identification & JSON/CSV integrity check..."
node scripts/verify_deidentification.mjs
if ($LASTEXITCODE -ne 0) {
  throw "De-identification verification failed. Aborting publish."
}

if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
  git init -b main
}

git add .
git status

$confirm = Read-Host "Proceed to commit and create $Visibility GitHub repo '$RepoName'? (yes/no)"
if ($confirm -ne "yes") {
  Write-Host "Aborted by user."
  exit 0
}

git commit -m "feat: publish 12-metro U.S. Healthcare & Luxury Beauty AI Visibility Benchmarks (2026)"
gh repo create $RepoName --$Visibility --source . --remote origin --push --description "Anonymized 12-metro U.S. AI Search Visibility Benchmarks (DentalGEO, MedSpaGEO, BeautyGEO) by Tianyu Tech Co. (CC-BY-4.0)"

Write-Host "Done! Next: Connect this repo at https://zenodo.org/account/settings/github/ to mint a permanent DOI."
