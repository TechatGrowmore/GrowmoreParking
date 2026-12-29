# Regenerates valet-journey frames with one consistent car (the dark grey BMW 7 Series
# from 03-handover.jpg / 03b-cockpit.jpg). Run from your own PowerShell terminal:
#   powershell -ExecutionPolicy Bypass -File scripts\generate-valet-journey.ps1
# Outputs go to public\valet-journey\new\ for review; nothing on the site changes.

$ref = Join-Path $PSScriptRoot "..\public\valet-journey" | Resolve-Path
$out = Join-Path $ref "new"
New-Item -ItemType Directory -Force $out | Out-Null
$agy = "$HOME\.gemini\bin\agy.exe"

$common = @"
Photorealistic, natural photo, landscape 16:9 at the same size as the reference images (1344x768).
The car must be the exact dark graphite-grey BMW 7 Series sedan shown in $ref\03-handover.jpg
(same colour, grille and wheels), with a blank white number plate and no text.
This is India: the car is right-hand drive, so the driver sits on the RIGHT and the driver's door is the front-right door.
Valets: Indian men in black suits, white shirts, black ties and white gloves.
Guest: Indian man in his 40s, navy suit, white shirt, navy tie, brown leather briefcase.
Soft overcast daylight at street level, dry pavement. No text, no logos, no watermark.
Save exactly ONE image to the path given and do not edit any other files. Reply only with the saved path.
"@

$shots = [ordered]@{
  '01-arrival.jpg'    = "Edit $ref\01-arrival.jpg: replace the Mercedes with the BMW 7 Series, same position and angle, and make the pavement dry. Keep the building, canopy and walking valet."
  '01b-curb-stop.jpg' = "Edit $ref\01b-curb-stop.jpg: change the lighting to soft overcast daytime with dry pavement, and have the valet reaching for the FRONT-RIGHT (driver's) door instead of the rear door. Keep the car, podium and building."
  '02-reception.jpg'  = "Edit $ref\02-reception.jpg: replace the Jaguar with the BMW 7 Series, same position and angle, front-right (driver's) door open toward the camera. Keep the people, architecture and podium."
  '02b-to-lobby.jpg'  = "New image at the same entrance as $ref\02-reception.jpg: the guest, seen from behind, walks with his briefcase toward the glass lobby doors. In the background the valet opens the front-right (driver's) door of the BMW 7 Series to get in. The guest must be walking TOWARD the building."
  '04-navigation.jpg' = "Edit $ref\04-navigation.jpg: replace the car with the BMW 7 Series, same position, with the valet visible in the right-hand driver's seat. Keep the ramp and raised boom barrier."
  '05a-reversing.jpg' = "New image in the basement from $ref\05a-reversing.jpg (concrete, green-banded pillars): the BMW 7 Series REVERSING straight into a marked bay toward the camera, white reversing lights on, neatly between the lines. The valet in the RIGHT-hand driver's seat looks over his shoulder."
  '05-parked.jpg'     = "Edit $ref\05-parked.jpg: replace the Audi with the BMW 7 Series parked nose-out, straight within the lines. Keep the valet beside it logging the bay on a smartphone and the basement."
}

foreach ($name in $shots.Keys) {
  $target = Join-Path $out $name
  if (Test-Path $target) { Write-Host "skip $name (exists)"; continue }
  Write-Host "generating $name ..."
  $prompt = "Use your image generation tool. Save the result as $target.`n`n$($shots[$name])`n`n$common"
  & $agy -p $prompt --add-dir $ref --add-dir $out --print-timeout 600s
}
Get-ChildItem $out
