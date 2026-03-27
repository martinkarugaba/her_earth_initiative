Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$base = 'public/stitch-assets'
$html = Join-Path $base 'stitch-home.html'
$allUrlsFile = Join-Path $base 'all-urls.txt'
$imageUrlsFile = Join-Path $base 'image-urls.txt'
$imagesDir = Join-Path $base 'images'

if (-not (Test-Path -LiteralPath $base)) {
  New-Item -ItemType Directory -Path $base -Force | Out-Null
}
if (-not (Test-Path -LiteralPath $imagesDir)) {
  New-Item -ItemType Directory -Path $imagesDir -Force | Out-Null
}
if (-not (Test-Path -LiteralPath $html)) {
  New-Item -ItemType File -Path $html -Force | Out-Null
}

$content = Get-Content -LiteralPath $html -Raw
$matches = [regex]::Matches($content, 'https://[^\s"''<>]+')
$allUrls = $matches | ForEach-Object { $_.Value } | Sort-Object -Unique
$allUrls | Set-Content -LiteralPath $allUrlsFile -Encoding UTF8

$imageUrls = $allUrls | Where-Object { $_ -match 'lh3\.googleusercontent\.com/aida-public|lh3\.googleusercontent\.com/aida/' }
$imageUrls | Set-Content -LiteralPath $imageUrlsFile -Encoding UTF8

$total = 0
$success = 0
$fail = 0
$created = @()

foreach ($url in $imageUrls) {
  if ([string]::IsNullOrWhiteSpace($url)) { continue }
  $total++
  $out = Join-Path $imagesDir ("img-$total.jpg")
  try {
    Invoke-WebRequest -Uri $url -OutFile $out -MaximumRedirection 10 -ErrorAction Stop | Out-Null
    $success++
    $created += $out
  } catch {
    $fail++
  }
}

Write-Output ("All URL count: " + $allUrls.Count)
Write-Output ("Image URL count: " + $imageUrls.Count)
Write-Output ("Downloads attempted: " + $total)
Write-Output ("Download success: " + $success)
Write-Output ("Download fail: " + $fail)
Write-Output 'Resulting files (name\tsize bytes):'
if ($created.Count -gt 0) {
  foreach ($f in $created) {
    $item = Get-Item -LiteralPath $f
    Write-Output ("{0}`t{1}" -f $item.Name, $item.Length)
  }
} else {
  Write-Output '(none)'
}
