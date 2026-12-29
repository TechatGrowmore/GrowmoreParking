'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function createSedan(bodyColor = 0x3b4248, isHero = false) {
  const group = new THREE.Group()
  const wheels = []

  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor,
    metalness: isHero ? 0.78 : 0.45,
    roughness: isHero ? 0.22 : 0.48,
  })
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x101820,
    metalness: 0.85,
    roughness: 0.12,
  })
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x14171a,
    roughness: 0.85,
  })
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xb6bec4,
    metalness: 0.85,
    roughness: 0.24,
  })

  // Lower chassis
  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 0.68), bodyMat)
  lower.position.y = 0.26
  lower.castShadow = true
  group.add(lower)

  // Sculpted upper cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.26, 0.58), bodyMat)
  cabin.position.set(-0.08, 0.53, 0)
  cabin.castShadow = true
  group.add(cabin)

  // Wrap-around dark glass band
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.6), glassMat)
  glass.position.set(-0.08, 0.51, 0)
  group.add(glass)

  // Hood slope
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.62), bodyMat)
  hood.position.set(0.45, 0.42, 0)
  hood.rotation.z = -0.14
  group.add(hood)

  // Wheels (grouped so we can spin them smoothly)
  const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16)
  const rimGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.085, 10)
  const positions = [
    [0.44, 0.13, 0.33],
    [0.44, 0.13, -0.33],
    [-0.44, 0.13, 0.33],
    [-0.44, 0.13, -0.33],
  ]
  positions.forEach(([x, y, z]) => {
    const wheelGroup = new THREE.Group()
    wheelGroup.position.set(x, y, z)

    const tire = new THREE.Mesh(wheelGeo, wheelMat)
    tire.rotation.x = Math.PI / 2
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.rotation.x = Math.PI / 2

    wheelGroup.add(tire, rim)
    group.add(wheelGroup)
    wheels.push(wheelGroup)
  })

  if (isHero) {
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
    const taillightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 })
    const hlGeo = new THREE.BoxGeometry(0.04, 0.07, 0.14)
    const hlL = new THREE.Mesh(hlGeo, headlightMat)
    hlL.position.set(0.71, 0.31, 0.22)
    const hlR = hlL.clone()
    hlR.position.z = -0.22
    group.add(hlL, hlR)

    const tlGeo = new THREE.BoxGeometry(0.04, 0.06, 0.16)
    const tlL = new THREE.Mesh(tlGeo, taillightMat)
    tlL.position.set(-0.71, 0.32, 0.21)
    const tlR = tlL.clone()
    tlR.position.z = -0.21
    group.add(tlL, tlR)

    // Subtle soft headlight floor beams projected ahead of the sedan
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const beamGeo = new THREE.ConeGeometry(0.55, 1.85, 16, 1, true)
    const beamL = new THREE.Mesh(beamGeo, beamMat)
    beamL.rotation.z = Math.PI / 2
    beamL.scale.set(1, 1, 0.28)
    beamL.position.set(1.6, 0.12, 0.22)

    const beamR = beamL.clone()
    beamR.position.z = -0.22
    group.add(beamL, beamR)
  }

  group.userData.wheels = wheels
  return group
}

export default function ValetRoute3D({ progressRef, className = '' }) {
  const containerRef = useRef(null)
  const pointerTiltRef = useRef({ x: 0, y: 0 })
  const [webglError, setWebglError] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglError(true)
      return
    }

    const width = container.clientWidth || 300
    const height = container.clientHeight || 180

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    camera.position.set(-2.4, 7.6, 10.6)
    camera.lookAt(0.25, 0.7, 0.4)

    // Lighting — warm architectural studio maquette
    const hemi = new THREE.HemisphereLight(0xf1f5f2, 0x16201a, 1.0)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.9)
    keyLight.position.set(-5, 11, 7)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 2
    keyLight.shadow.camera.far = 28
    const d = 7.5
    keyLight.shadow.camera.left = -d
    keyLight.shadow.camera.right = d
    keyLight.shadow.camera.top = d
    keyLight.shadow.camera.bottom = -d
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x4ade80, 0.65)
    rimLight.position.set(8, 5, -6)
    scene.add(rimLight)

    const basementGlow = new THREE.PointLight(0xd9f9e5, 1.35, 9)
    basementGlow.position.set(-1.3, 1.3, 2.75)
    scene.add(basementGlow)

    // Materials
    const slabTopMat = new THREE.MeshStandardMaterial({
      color: 0x262f2b,
      roughness: 0.78,
      metalness: 0.08,
    })
    const slabSideMat = new THREE.MeshStandardMaterial({
      color: 0x18201c,
      roughness: 0.85,
    })
    const limestoneMat = new THREE.MeshStandardMaterial({
      color: 0xd6cfc2,
      roughness: 0.65,
      metalness: 0.05,
    })
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x2d3533,
      roughness: 0.35,
      metalness: 0.78,
    })
    const canopyGlassMat = new THREE.MeshStandardMaterial({
      color: 0x99f6c4,
      transparent: true,
      opacity: 0.24,
      roughness: 0.15,
      metalness: 0.3,
    })
    const lineWhiteMat = new THREE.MeshBasicMaterial({
      color: 0xe5ece8,
      transparent: true,
      opacity: 0.62,
    })
    const emeraldMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e,
    })

    const modelGroup = new THREE.Group()
    scene.add(modelGroup)

    // Base plinth
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(11.4, 0.22, 8.6),
      new THREE.MeshStandardMaterial({ color: 0x101613, roughness: 0.9 })
    )
    plinth.position.set(0, -0.36, 0.25)
    modelGroup.add(plinth)

    // Level B2 floor slab (y = 0)
    const b2Slab = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.26, 4.4),
      [slabSideMat, slabSideMat, slabTopMat, slabSideMat, slabSideMat, slabSideMat]
    )
    b2Slab.position.set(0, -0.13, 2.05)
    b2Slab.receiveShadow = true
    modelGroup.add(b2Slab)

    // Level L1 porte-cochère deck (y = 1.9)
    const l1Slab = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.28, 3.6),
      [slabSideMat, slabSideMat, slabTopMat, slabSideMat, slabSideMat, slabSideMat]
    )
    l1Slab.position.set(0, 1.76, -2.05)
    l1Slab.receiveShadow = true
    l1Slab.castShadow = true
    modelGroup.add(l1Slab)

    // Travertine building facade wall behind L1
    const facade = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 2.15, 0.28),
      limestoneMat
    )
    facade.position.set(-1.3, 2.98, -3.65)
    facade.receiveShadow = true
    facade.castShadow = true
    modelGroup.add(facade)

    const lobbyGlass = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 1.55, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x1d2b24,
        roughness: 0.15,
        metalness: 0.75,
        emissive: 0x4b381b,
        emissiveIntensity: 0.42,
      })
    )
    lobbyGlass.position.set(-1.3, 2.68, -3.49)
    modelGroup.add(lobbyGlass)

    // Canopy roof & pillars
    const canopyFrame = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.1, 2.1),
      steelMat
    )
    canopyFrame.position.set(-1.25, 3.45, -2.45)
    canopyFrame.castShadow = true
    modelGroup.add(canopyFrame)

    const canopyGlass = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.06, 1.85),
      canopyGlassMat
    )
    canopyGlass.position.set(-1.25, 3.51, -2.45)
    modelGroup.add(canopyGlass)

    ;[-3.85, -1.25, 1.35].forEach((px) => {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 1.55, 0.24),
        limestoneMat
      )
      col.position.set(px, 2.68, -3.28)
      col.castShadow = true
      modelGroup.add(col)
    })

    // Valet Podium + glowing emerald reception marker
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.62, 0.36),
      steelMat
    )
    podium.position.set(-0.25, 2.21, -2.9)
    podium.castShadow = true
    modelGroup.add(podium)

    const podiumRing = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.45, 28),
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      })
    )
    podiumRing.rotation.x = -Math.PI / 2
    podiumRing.position.set(-0.25, 1.92, -1.9)
    modelGroup.add(podiumRing)

    // Smooth curved ramp linking L1 down to B2
    const rampSteps = 14
    const rampCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.35, 1.9, -1.9),
      new THREE.Vector3(4.1, 1.32, -1.1),
      new THREE.Vector3(4.45, 0.62, 0.2),
      new THREE.Vector3(3.85, 0.02, 1.35),
    ])
    for (let i = 0; i < rampSteps; i++) {
      const t = i / (rampSteps - 1)
      const pt = rampCurve.getPointAt(t)
      const tan = rampCurve.getTangentAt(t)
      const seg = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.14, 0.72),
        slabTopMat
      )
      seg.position.copy(pt).add(new THREE.Vector3(0, -0.07, 0))
      seg.rotation.y = Math.atan2(tan.x, tan.z)
      seg.rotation.x = -Math.asin(Math.max(-0.9, Math.min(0.9, tan.y)))
      seg.receiveShadow = true
      modelGroup.add(seg)
    }

    // Automatic Boom Barrier at ramp entrance
    const barrierPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.62, 0.2),
      steelMat
    )
    barrierPost.position.set(2.35, 2.21, -2.62)
    barrierPost.castShadow = true
    modelGroup.add(barrierPost)

    const barrierPivot = new THREE.Group()
    barrierPivot.position.set(2.35, 2.42, -2.56)
    const barrierArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.07, 1.55),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.4,
      })
    )
    barrierArm.position.set(0, 0, 0.76)
    const armTip = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.08, 0.35),
      emeraldMat
    )
    armTip.position.set(0, 0, 1.25)
    barrierPivot.add(barrierArm, armTip)
    modelGroup.add(barrierPivot)

    // B2 Columns with muted forest-green band
    const colBandMat = new THREE.MeshStandardMaterial({
      color: 0x166534,
      roughness: 0.65,
    })
    ;[-4.3, -2.35, -0.4, 1.55].forEach((cx) => {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 1.38, 0.26),
        new THREE.MeshStandardMaterial({ color: 0x9aa39d, roughness: 0.8 })
      )
      pillar.position.set(cx, 0.69, 0.85)
      pillar.castShadow = true
      modelGroup.add(pillar)

      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.275, 0.24, 0.275),
        colBandMat
      )
      band.position.set(cx, 0.75, 0.85)
      modelGroup.add(band)
    })

    // Parking bay markings on B2
    const bayXs = [-3.9, -2.7, -1.5, -0.3, 0.9]
    bayXs.forEach((bx) => {
      const lineL = new THREE.Mesh(
        new THREE.PlaneGeometry(0.05, 1.75),
        lineWhiteMat
      )
      lineL.rotation.x = -Math.PI / 2
      lineL.position.set(bx - 0.52, 0.012, 2.85)
      modelGroup.add(lineL)
    })
    const backLine = new THREE.Mesh(
      new THREE.PlaneGeometry(6.05, 0.05),
      lineWhiteMat
    )
    backLine.rotation.x = -Math.PI / 2
    backLine.position.set(-1.42, 0.012, 3.7)
    modelGroup.add(backLine)

    // Highlight frame for reserved slot B2-14
    const slotGlowMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    })
    const slotGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 1.65),
      slotGlowMat
    )
    slotGlow.rotation.x = -Math.PI / 2
    slotGlow.position.set(-1.5, 0.014, 2.85)
    modelGroup.add(slotGlow)

    const slotOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.98, 1.65)),
      new THREE.LineBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.35,
      })
    )
    slotOutline.rotation.x = -Math.PI / 2
    slotOutline.position.set(-1.5, 0.022, 2.85)
    modelGroup.add(slotOutline)

    // Other parked cars for realism
    const parkedCars = [
      { x: -3.9, color: 0x9aa0a6 },
      { x: -2.7, color: 0x273036 },
      { x: 0.9, color: 0x6b7280 },
    ]
    parkedCars.forEach(({ x, color }) => {
      const car = createSedan(color, false)
      car.position.set(x, 0.0, 2.85)
      car.rotation.y = Math.PI / 2
      car.scale.setScalar(0.92)
      modelGroup.add(car)
    })

    // Full Journey Spline
    const journeyPoints = [
      new THREE.Vector3(-4.85, 1.9, -1.9),
      new THREE.Vector3(-2.6, 1.9, -1.9),
      new THREE.Vector3(-0.25, 1.9, -1.9),
      new THREE.Vector3(2.35, 1.9, -1.9),
      new THREE.Vector3(4.1, 1.32, -1.1),
      new THREE.Vector3(4.45, 0.62, 0.2),
      new THREE.Vector3(3.85, 0.02, 1.35),
      new THREE.Vector3(1.6, 0.01, 1.6),
      new THREE.Vector3(-0.8, 0.01, 1.65),
      new THREE.Vector3(-1.5, 0.01, 2.2),
      new THREE.Vector3(-1.5, 0.01, 2.85),
    ]
    const journeyCurve = new THREE.CatmullRomCurve3(
      journeyPoints,
      false,
      'catmullrom',
      0.4
    )

    // Subtle full path trajectory ribbon
    const pathTube = new THREE.Mesh(
      new THREE.TubeGeometry(journeyCurve, 90, 0.032, 6, false),
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.34,
      })
    )
    pathTube.position.y = 0.05
    modelGroup.add(pathTube)

    // Hero Car + delicate floating emerald GPS marker above roof
    const heroCar = createSedan(0x4b5563, true)
    heroCar.scale.setScalar(0.95)
    modelGroup.add(heroCar)

    const carBeacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.9,
      })
    )
    carBeacon.position.set(0, 1.05, 0)
    heroCar.add(carBeacon)

    const mapScrollToSpline = (p) => {
      if (p < 0.2) {
        return (p / 0.2) * 0.24
      }
      if (p < 0.42) {
        return 0.24 + ((p - 0.2) / 0.22) * 0.02
      }
      if (p < 0.58) {
        return 0.26 + ((p - 0.42) / 0.16) * 0.06
      }
      if (p < 0.85) {
        return 0.32 + ((p - 0.58) / 0.27) * 0.5
      }
      return 0.82 + ((p - 0.85) / 0.15) * 0.18
    }

    let rafId
    let smoothedP = 0
    let prevT = 0
    let wheelAngle = 0
    const clock = new THREE.Clock()

    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop)
      const targetP = Math.max(0, Math.min(1, progressRef?.current ?? 0))
      smoothedP += (targetP - smoothedP) * 0.095
      const elapsed = clock.getElapsedTime()

      const t = Math.max(0, Math.min(0.999, mapScrollToSpline(smoothedP)))
      const pos = journeyCurve.getPointAt(t)
      const nextT = Math.min(1, t + 0.015)
      const tangent = journeyCurve.getPointAt(nextT).sub(pos).normalize()

      heroCar.position.copy(pos)
      heroCar.rotation.y = Math.atan2(-tangent.z, tangent.x)
      heroCar.rotation.z =
        Math.asin(Math.max(-0.5, Math.min(0.5, tangent.y))) * 0.85

      // Spin wheels cleanly proportional to forward/reverse distance traveled
      const deltaT = t - prevT
      prevT = t
      wheelAngle -= deltaT * 85
      if (heroCar.userData.wheels) {
        heroCar.userData.wheels.forEach((w) => {
          w.rotation.z = wheelAngle
        })
      }

      // Gently bob & spin the emerald beacon
      carBeacon.rotation.y = elapsed * 1.8
      carBeacon.position.y = 1.02 + Math.sin(elapsed * 3.2) * 0.06

      // Boom barrier opens smoothly during handover & ramp descent
      let barrierLift = 0
      if (smoothedP > 0.45 && smoothedP < 0.62) {
        barrierLift = (smoothedP - 0.45) / 0.17
      } else if (smoothedP >= 0.62 && smoothedP < 0.78) {
        barrierLift = 1
      } else if (smoothedP >= 0.78 && smoothedP < 0.9) {
        barrierLift = 1 - (smoothedP - 0.78) / 0.12
      }
      barrierPivot.rotation.x = -barrierLift * 1.32

      // Reception podium emerald pulse
      const atPodium = smoothedP > 0.16 && smoothedP < 0.58
      if (atPodium) {
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.2)
        podiumRing.material.opacity = 0.28 + pulse * 0.48
        const s = 0.9 + pulse * 0.45
        podiumRing.scale.set(s, s, 1)
      } else {
        podiumRing.material.opacity *= 0.88
      }

      // Highlight reserved bay B2-14 as car approaches final chapter
      const bayStrength = Math.max(0, (smoothedP - 0.75) / 0.25)
      const bayPulse = 0.5 + 0.5 * Math.sin(elapsed * 3.0)
      slotGlowMat.opacity = 0.08 + bayStrength * (0.24 + bayPulse * 0.14)
      slotOutline.material.opacity = 0.3 + bayStrength * 0.7

      // Subtle architectural camera pan + pointer hover tilt
      const tilt = pointerTiltRef.current
      const camX = -2.4 + smoothedP * 1.55 + tilt.x * 1.15
      const camY = 7.7 - smoothedP * 1.15 + tilt.y * 0.65
      const camZ = 10.6 - smoothedP * 1.0
      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.07)
      camera.lookAt(
        0.2 + smoothedP * -0.45,
        0.95 - smoothedP * 0.35,
        0.2 + smoothedP * 1.15
      )

      renderer.render(scene, camera)
    }

    renderLoop()

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 300
      const h = container.clientHeight || 160
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResize)
        : null
    if (resizeObserver) resizeObserver.observe(container)
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      if (resizeObserver) resizeObserver.disconnect()
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
    }
  }, [progressRef])

  if (webglError) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-obsidian-900 border border-white/10 text-xs text-gray-400 ${className}`}
      >
        L1 Porte-Cochère → Ramp → Bay B2-14
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2
        pointerTiltRef.current = { x: nx, y: -ny }
      }}
      onPointerLeave={() => {
        pointerTiltRef.current = { x: 0, y: 0 }
      }}
      className={`relative overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D architectural model showing the vehicle route from the corporate entrance down to parking bay B2-14"
    />
  )
}
