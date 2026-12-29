# Generates the Boom Barrier journey images with Gemini (Antigravity CLI).
# Run from your own PowerShell terminal in the project folder:
#   powershell -ExecutionPolicy Bypass -File scripts\generate-boom-barrier-journey.ps1
# Images are written to public\boom-barrier\journey\. Existing files are skipped, so you can
# delete one image and re-run to regenerate only that shot.
# The first shot (b1-approach) is generated on its own and then used as the visual reference
# for every other shot, so the car, barrier, camera and campus stay consistent.

param([string[]]$Only)

$root = Join-Path $PSScriptRoot "..\public\boom-barrier" | Resolve-Path
$out = Join-Path $root "journey"
New-Item -ItemType Directory -Force $out | Out-Null
$agy = "$HOME\.gemini\bin\agy.exe"

$style = @"
STYLE: Photorealistic, natural documentary-style photograph, landscape 16:9 at 1344x768 pixels, eye-level or slightly elevated camera, realistic lens, no fisheye. Soft overcast daylight, dry ground, realistic colours. No readable text anywhere, no logos, no brand badges, no watermark, no UI overlays.

SETTING: The vehicle entry/exit plaza of a modern corporate office campus in Mumbai, India. Clean grey concrete driveway with white lane markings and a painted white stop line, landscaped planters, a glass-and-stone office tower in the background. India drives on the LEFT.

CAR (identical in every shot): a white mid-size SUV with no visible brand badges. It is right-hand drive: the driver sits on the RIGHT side of the car. It has white Indian-format number plates front and rear whose characters are soft and unreadable.

BOOM BARRIER (identical in every shot): a modern automatic boom barrier with a slim dark-grey steel cabinet on a raised kerb island on the RIGHT-hand side of the lane (the driver's side), and a straight white aluminium arm with red reflective stripes spanning the lane. On top of the cabinet is a small two-lamp traffic signal (red above green).

ANPR CAMERA (identical in every shot): a compact white bullet camera with a small infrared illuminator ring, mounted on a slim dark-grey pole about 1.5 m tall on the same island, about 3 m before the barrier, angled toward the front of approaching cars.
"@

$refNote = "Use $out\b1-approach.jpg as the visual reference: keep the exact same car, boom barrier, ANPR camera, campus architecture, colours and lighting."

$shots = [ordered]@{
  'b1-approach.jpg'      = "Wide shot from slightly behind and to the left of the entry lane: the white SUV drives slowly toward the CLOSED boom barrier (arm horizontal, blocking the lane). The ANPR camera pole stands on the island, aimed at the car. The RED signal lamp on the cabinet is lit, the green lamp is off."
  'hero.jpg'             = "Wide establishing shot of the whole entry/exit plaza: two lanes separated by a raised island, an IN lane and an OUT lane, each with its own boom barrier and ANPR camera pole, and a small glass security cabin with a uniformed security guard inside on the island. The white SUV approaches the IN lane. Leave calm open space on the LEFT third of the frame (sky, building, driveway) for headline text."
  'b2-scan.jpg'          = "Close-up from just behind and beside the ANPR camera: the camera fills the left foreground in sharp focus, its infrared ring faintly glowing, aimed at the front of the white SUV which has STOPPED at the white stop line about 3 m away. The closed white-and-red barrier arm crosses the frame in front of the car. Shallow depth of field; the car's front plate is soft and unreadable."
  'b3-verified.jpg'      = "Medium side view of the lane: the white SUV waits at the stop line. The signal on the barrier cabinet has switched: the GREEN lamp is lit and the red lamp is off. The barrier arm has just started to lift and is angled about 20 degrees upward."
  'b4-gate-open.jpg'     = "Front three-quarter view: the barrier arm is fully RAISED to vertical, the GREEN lamp is lit, and the white SUV drives forward through the open lane past the barrier into the campus. The driver is visible behind the windscreen on the RIGHT-hand side of the car."
  'b5-parked.jpg'        = "Inside the campus's clean, well-lit basement car park: smooth grey epoxy floor, white bay lines, concrete pillars with a muted green band, linear LED ceiling lights. The same white SUV is parked neatly NOSE-OUT, straight and centred within a marked bay, engine off. A few other cars parked further away. No people."
  'b6-exit-approach.jpg' = "The campus EXIT lane at the top of the basement ramp: the white SUV, seen from the front, approaches a CLOSED exit boom barrier from inside the campus. An identical ANPR camera pole on the island faces the car. RED lamp lit. Beyond the barrier the campus gate and a city street are visible."
  'b7-exit-open.jpg'     = "Rear three-quarter view: the exit barrier arm is fully RAISED, the GREEN lamp is lit, and the white SUV drives out through the gate onto the city street, rear plate soft and unreadable."
}

if ($Only) { $names = $shots.Keys | Where-Object { $Only -contains $_ } } else { $names = $shots.Keys }

foreach ($name in $names) {
  $target = Join-Path $out $name
  if (Test-Path $target) { Write-Host "skip $name (exists)"; continue }
  $ref = if ($name -ne 'b1-approach.jpg' -and (Test-Path (Join-Path $out 'b1-approach.jpg'))) { $refNote } else { '' }
  Write-Host "generating $name ..."
  $prompt = @"
Use your image generation tool to create exactly ONE image and save it to $target . Do not create or edit any other file. Reply only with the saved path.

SHOT: $($shots[$name])

$ref

$style
"@
  & $agy -p $prompt --add-dir $out --print-timeout 900s
}
Get-ChildItem $out | Select-Object Name, Length
