# Rebuild index.html from the upstream HTML shell + minified app.out.js
# Usage:  pwsh -NoProfile -File src\build.ps1
# Expects: ..\index.original.html (HTML shell)  and  .\app.out.js (terser output)
$ErrorActionPreference = "Stop"
$srcDir = $PSScriptRoot
$root = Split-Path $srcDir -Parent
$origPath = Join-Path $root "index.original.html"
$jsPath = Join-Path $srcDir "app.out.js"
$outPath = Join-Path $root "index.html"

if (-not (Test-Path $jsPath)) { throw "app.out.js missing - run: npx terser app.js --module -c -m -o app.out.js" }

$orig = [System.IO.File]::ReadAllText($origPath)
$js = [System.IO.File]::ReadAllText($jsPath)

$tag = '<script type="module">'
$start = $orig.IndexOf($tag)
if ($start -lt 0) { throw "module script tag not found" }
$endTag = '</script>'
$end = $orig.IndexOf($endTag, $start)
if ($end -lt 0) { throw "closing script tag not found" }
$end += $endTag.Length

$head = $orig.Substring(0, $start)
$tail = $orig.Substring($end)

$head = $head.Replace('<title>React Artifact</title>', '<title>Morse Commander</title>')
$head = $head.Replace('content="width=device-width, initial-scale=1"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')

$result = $head + $tag + "`n" + $js + "`n" + $endTag + $tail
[System.IO.File]::WriteAllText($outPath, $result, (New-Object System.Text.UTF8Encoding $false))

"written: {0:N0} bytes" -f (Get-Item $outPath).Length
