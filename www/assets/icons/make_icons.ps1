Add-Type -AssemblyName System.Drawing
function Make-Icon([int]$size, [string]$path) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::FromArgb(26,86,160))
  $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, [float]($size*0.038))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $bagTop = [float]($size * 0.40)
  $bagLeft = [float]($size * 0.27)
  $bagRight = [float]($size * 0.73)
  $bagBottom = [float]($size * 0.78)
  $g.DrawLine($pen, $bagLeft, $bagTop, $bagRight, $bagTop)
  $g.DrawLine($pen, $bagLeft, $bagTop, [float]($bagLeft+$size*0.05), $bagBottom)
  $g.DrawLine($pen, $bagRight, $bagTop, [float]($bagRight-$size*0.05), $bagBottom)
  $g.DrawLine($pen, [float]($bagLeft+$size*0.05), $bagBottom, [float]($bagRight-$size*0.05), $bagBottom)
  $handlePen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, [float]($size*0.038))
  $handlePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $handlePen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $g.DrawArc($handlePen, [float]($size*0.37), [float]($size*0.22), [float]($size*0.26), [float]($size*0.32), 180, 180)
  $checkPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(230,255,255,255), [float]($size*0.042))
  $checkPen.StartCap=[System.Drawing.Drawing2D.LineCap]::Round
  $checkPen.EndCap=[System.Drawing.Drawing2D.LineCap]::Round
  $checkPen.LineJoin=[System.Drawing.Drawing2D.LineJoin]::Round
  $g.DrawLines($checkPen, [System.Drawing.PointF[]]@(
    [System.Drawing.PointF]::new([float]($size*0.41),[float]($size*0.58)),
    [System.Drawing.PointF]::new([float]($size*0.48),[float]($size*0.65)),
    [System.Drawing.PointF]::new([float]($size*0.61),[float]($size*0.50))
  ))
  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
Make-Icon 192 (Join-Path $base 'icon-192.png')
Make-Icon 512 (Join-Path $base 'icon-512.png')
Write-Output 'ok'
