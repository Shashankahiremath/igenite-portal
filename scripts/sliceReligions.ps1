Add-Type -AssemblyName System.Drawing

$srcPath = Resolve-Path "src/assets/religions-master-panoramic.png"
$source = [System.Drawing.Bitmap]::FromFile($srcPath)
$w = $source.Width
$h = $source.Height
$halfW = [int]($w / 2)

Write-Host "Source Width: $w, Height: $h, Half: $halfW"

# Part 1 (Left 4 columns: 0 to 512)
$rect1 = New-Object System.Drawing.Rectangle(0, 0, $halfW, $h)
$bmp1 = $source.Clone($rect1, $source.PixelFormat)
$bmp1.Save("src/assets/religions-group1-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp1.Dispose()

# Part 2 (Right 4 columns: 512 to 1024)
$rect2 = New-Object System.Drawing.Rectangle($halfW, 0, ($w - $halfW), $h)
$bmp2 = $source.Clone($rect2, $source.PixelFormat)
$bmp2.Save("src/assets/religions-group2-4.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp2.Dispose()

$source.Dispose()
Write-Host "Successfully generated Part 1 and Part 2 from master artwork!"
