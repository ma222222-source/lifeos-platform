$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host ""
Write-Host "いわて地域くらし手続きナビ v4.0.0 を起動します。"
Write-Host "この画面は、サイトを使っている間は閉じないでください。"
Write-Host ""

$python = $null
if (Get-Command py -ErrorAction SilentlyContinue) {
    $python = @("py", "-m", "http.server", "8000")
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    $python = @("python", "-m", "http.server", "8000")
} else {
    Write-Host "Pythonが見つかりません。Python 3をインストールしてください。" -ForegroundColor Red
    Read-Host "Enterキーで閉じる"
    exit 1
}

Start-Job -ScriptBlock {
    Start-Sleep -Seconds 2
    Start-Process "http://localhost:8000/"
} | Out-Null

if ($python[0] -eq "py") {
    & py -m http.server 8000
} else {
    & python -m http.server 8000
}
