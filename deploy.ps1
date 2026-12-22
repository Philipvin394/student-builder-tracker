param(
    [string]$Message = ""
)

$ErrorActionPreference = "Stop"

Write-Host "`n[1/5] Running production build..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed. Stopping before commit/deploy." -ForegroundColor Red
    exit 1
}

Write-Host "`n[2/5] Checking git status..." -ForegroundColor Cyan
git status

if (-not $Message) {
    $Message = Read-Host "`nEnter commit message (or press Enter to cancel)"
    if ([string]::IsNullOrWhiteSpace($Message)) {
        Write-Host "Cancelled — nothing committed or deployed." -ForegroundColor Yellow
        exit 0
    }
}

Write-Host "`n[3/5] Staging and committing changes..." -ForegroundColor Cyan
git add .
git commit -m "$Message"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Nothing new to commit or commit failed." -ForegroundColor Yellow
    exit 1
}

Write-Host "`n[4/5] Pushing to GitHub (origin main)..." -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "Git push failed. Fix the error before deploying." -ForegroundColor Red
    exit 1
}

Write-Host "`n[5/5] Deploying to AWS Amplify..." -ForegroundColor Cyan
aws amplifygen3 deploy -e production
if ($LASTEXITCODE -ne 0) {
    Write-Host "Amplify deploy failed." -ForegroundColor Red
    exit 1
}

Write-Host "`nDone! GitHub and AWS Amplify are both up to date." -ForegroundColor Green