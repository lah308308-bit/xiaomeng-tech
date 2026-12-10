# 一键发布到 GitHub Pages（PowerShell + gh CLI，无需 git 凭证）
# 用法：在本目录执行
#   powershell -ExecutionPolicy Bypass -File .\deploy.ps1 -Message "改了什么"
param([string]$Message = "更新官网")

$ErrorActionPreference = "Stop"
$Owner = "lah308308-bit"
$Repo  = "xiaomeng-tech"
$root  = $PSScriptRoot
$utf8  = New-Object System.Text.UTF8Encoding($false)

function Invoke-GhJson([string]$json, [string[]]$ghArgs) {
  $tmp = Join-Path $env:TEMP ("gh-" + [guid]::NewGuid().ToString("N") + ".json")
  [System.IO.File]::WriteAllText($tmp, $json, $utf8)
  try {
    $out = & gh @ghArgs --input $tmp --jq ".sha" 2>&1
    if ($LASTEXITCODE -ne 0) { throw "gh 调用失败：$out" }
    return $out.Trim()
  } finally { Remove-Item $tmp -ErrorAction SilentlyContinue }
}

Write-Host "→ 收集文件" -ForegroundColor Cyan
$files = Get-ChildItem -Path $root -Recurse -File -Force |
  Where-Object { $_.FullName -notmatch '\\\.git\\' }
Write-Host ("  共 {0} 个文件" -f $files.Count)

$head = (& gh api "repos/$Owner/$Repo/commits/main" --jq ".sha").Trim()

$tree = @()
foreach ($f in $files) {
  $rel = $f.FullName.Substring($root.Length).TrimStart('\').Replace('\', '/')
  $b64 = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($f.FullName))
  $payload = @{ content = $b64; encoding = "base64" } | ConvertTo-Json -Compress
  $sha = Invoke-GhJson $payload @("api", "-X", "POST", "repos/$Owner/$Repo/git/blobs")
  $tree += @{ path = $rel; mode = "100644"; type = "blob"; sha = $sha }
  Write-Host ("  {0,-26} {1,8:N0} B" -f $rel, $f.Length)
}

$treeJson = @{ tree = $tree } | ConvertTo-Json -Depth 6 -Compress
$treeSha = Invoke-GhJson $treeJson @("api", "-X", "POST", "repos/$Owner/$Repo/git/trees")

$commitJson = @{ message = $Message; tree = $treeSha; parents = @($head) } | ConvertTo-Json -Depth 4 -Compress
$commit = Invoke-GhJson $commitJson @("api", "-X", "POST", "repos/$Owner/$Repo/git/commits")

$refJson = @{ sha = $commit; force = $true } | ConvertTo-Json -Compress
Invoke-GhJson $refJson @("api", "-X", "PATCH", "repos/$Owner/$Repo/git/refs/heads/main") | Out-Null

Write-Host ("✔ 已提交 " + $commit.Substring(0, 10)) -ForegroundColor Green
Write-Host "  约 1 分钟后生效：https://lah308308-bit.github.io/xiaomeng-tech/" -ForegroundColor Green
