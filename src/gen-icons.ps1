Add-Type -AssemblyName System.Drawing

$srcPng = "C:\Tools\AIG\morse-commander\icons\apk-icon-512.png"
$res    = "C:\Tools\AIG\morse-commander\android\app\src\main\res"
$navy   = [System.Drawing.ColorTranslator]::FromHtml("#0A1A2F")

$orig = [System.Drawing.Image]::FromFile($srcPng)
# crop away the gold title band and outer frame so the launcher icon reads as a square mark
$crop = New-Object System.Drawing.Rectangle 24, 48, 464, 464

function New-Bitmap([int]$w, [int]$h, [System.Drawing.Color]$bg, [bool]$transparent) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  if ($transparent) { $g.Clear([System.Drawing.Color]::Transparent) } else { $g.Clear($bg) }
  return @{ Bmp = $bmp; G = $g }
}

function Draw-Art($g, [System.Drawing.RectangleF]$rect, [int]$radius) {
  if ($radius -gt 0) {
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc($rect.X, $rect.Y, $radius * 2, $radius * 2, 180, 90)
    $path.AddArc($rect.Right - $radius * 2, $rect.Y, $radius * 2, $radius * 2, 270, 90)
    $path.AddArc($rect.Right - $radius * 2, $rect.Bottom - $radius * 2, $radius * 2, $radius * 2, 0, 90)
    $path.AddArc($rect.X, $rect.Bottom - $radius * 2, $radius * 2, $radius * 2, 90, 90)
    $path.CloseFigure()
    $old = $g.Clip
    $g.SetClip($path)
    $g.DrawImage($orig, $rect, $crop, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Clip = $old
    $path.Dispose()
  } else {
    $g.DrawImage($orig, $rect, $crop, [System.Drawing.GraphicsUnit]::Pixel)
  }
}

# ---------- launcher icons ----------
$densities = @(
  @{ dir = "mipmap-mdpi";    px = 48  },
  @{ dir = "mipmap-hdpi";    px = 72  },
  @{ dir = "mipmap-xhdpi";   px = 96  },
  @{ dir = "mipmap-xxhdpi";  px = 144 },
  @{ dir = "mipmap-xxxhdpi"; px = 192 }
)

foreach ($d in $densities) {
  $out = Join-Path $res $d.dir
  New-Item -ItemType Directory -Force -Path $out | Out-Null
  $px = $d.px

  # legacy square icon (full bleed)
  $o = New-Bitmap $px $px $navy $false
  Draw-Art $o.G (New-Object System.Drawing.RectangleF 0, 0, $px, $px) 0
  $o.G.Dispose(); $o.Bmp.Save((Join-Path $out "ic_launcher.png"), [System.Drawing.Imaging.ImageFormat]::Png); $o.Bmp.Dispose()

  # legacy round icon
  $o = New-Bitmap $px $px $navy $true
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddEllipse(0, 0, $px - 1, $px - 1)
  $o.G.SetClip($path)
  Draw-Art $o.G (New-Object System.Drawing.RectangleF 0, 0, $px, $px) 0
  $o.G.ResetClip()
  $path.Dispose()
  $o.G.Dispose(); $o.Bmp.Save((Join-Path $out "ic_launcher_round.png"), [System.Drawing.Imaging.ImageFormat]::Png); $o.Bmp.Dispose()

  # adaptive foreground: 108dp canvas, art inside the 72dp safe zone
  $fg = [int]($px * 2.25)
  $art = [int]($fg * 0.72)
  $off = [int](($fg - $art) / 2)
  $o = New-Bitmap $fg $fg $navy $true
  Draw-Art $o.G (New-Object System.Drawing.RectangleF $off, $off, $art, $art) ([int]($art * 0.09))
  $o.G.Dispose(); $o.Bmp.Save((Join-Path $out "ic_launcher_foreground.png"), [System.Drawing.Imaging.ImageFormat]::Png); $o.Bmp.Dispose()
  Write-Host "icons $($d.dir) @ ${px}px"
}

# ---------- splash screens (portrait only) ----------
Remove-Item (Join-Path $res "drawable-land-mdpi"), (Join-Path $res "drawable-land-hdpi"), `
            (Join-Path $res "drawable-land-xhdpi"), (Join-Path $res "drawable-land-xxhdpi"), `
            (Join-Path $res "drawable-land-xxxhdpi") -Recurse -Force -ErrorAction SilentlyContinue

$splashes = @(
  @{ dir = "drawable";             w = 1080; h = 1920 },
  @{ dir = "drawable-port-mdpi";    w = 320;  h = 480  },
  @{ dir = "drawable-port-hdpi";    w = 480;  h = 800  },
  @{ dir = "drawable-port-xhdpi";   w = 720;  h = 1280 },
  @{ dir = "drawable-port-xxhdpi";  w = 960;  h = 1600 },
  @{ dir = "drawable-port-xxxhdpi"; w = 1280; h = 1920 }
)

foreach ($s in $splashes) {
  $out = Join-Path $res $s.dir
  New-Item -ItemType Directory -Force -Path $out | Out-Null
  $w = $s.w; $h = $s.h
  $o = New-Bitmap $w $h $navy $false
  # brass hairline behind the card for a little depth
  $art = [int]($w * 0.56)
  $off = [int](($w - $art) / 2)
  $y = [int](($h - $art) / 2)
  $shadow = New-Object System.Drawing.RectangleF ($off - 6), ($y - 6), ($art + 12), ($art + 12)
  $o.G.FillRectangle((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(60, 232, 195, 58))), $shadow)
  Draw-Art $o.G (New-Object System.Drawing.RectangleF $off, $y, $art, $art) ([int]($art * 0.08))
  $o.G.Dispose(); $o.Bmp.Save((Join-Path $out "splash.png"), [System.Drawing.Imaging.ImageFormat]::Png); $o.Bmp.Dispose()
  Write-Host "splash $($s.dir) ${w}x${h}"
}

$orig.Dispose()
Write-Host "done"
