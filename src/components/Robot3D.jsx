import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const CYAN = new THREE.Color('#12e8ff')
const PINK = new THREE.Color('#ff7a90')

/**
 * Robot construit en Three.js (aucun fichier 3D externe) :
 * - flotte en continu, la tête et le corps suivent le curseur
 * - salue d'un bras au survol / à l'arrivée, saute au clic et change la couleur de son cœur
 */
export default function Robot3D({ className = '', waveOnLoad = true }) {
  const host = useRef(null)

  useEffect(() => {
    const el = host.current
    if (!el) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environmentIntensity = 0.55

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
    camera.position.set(0, 0.15, 10.2)

    // lumières : clé blanche + contre-jours cyan / bleu pour le côté « néon »
    const key = new THREE.DirectionalLight('#ffffff', 2.1)
    key.position.set(3, 4, 6)
    scene.add(key)
    const rimC = new THREE.PointLight('#17e6ff', 70, 14)
    rimC.position.set(-4.5, 1.5, -1.5)
    scene.add(rimC)
    const rimB = new THREE.PointLight('#3b6cff', 60, 14)
    rimB.position.set(4.5, -1, -2)
    scene.add(rimB)
    scene.add(new THREE.AmbientLight('#4a66b8', 0.5))

    // matériaux
    const shell = new THREE.MeshPhysicalMaterial({ color: '#2b4fb8', metalness: 0.25, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 })
    const shellDark = new THREE.MeshPhysicalMaterial({ color: '#16286b', metalness: 0.3, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.2 })
    const face = new THREE.MeshPhysicalMaterial({ color: '#050b22', metalness: 0.5, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 })
    const glow = new THREE.MeshStandardMaterial({ color: CYAN, emissive: CYAN, emissiveIntensity: 2.4, roughness: 0.4 })
    const heart = new THREE.MeshStandardMaterial({ color: CYAN, emissive: CYAN, emissiveIntensity: 2.6, roughness: 0.4 })

    const robot = new THREE.Group()
    scene.add(robot)

    // ----- tête -----
    const head = new THREE.Group()
    head.position.y = 0.95
    robot.add(head)

    const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), shell)
    skull.scale.set(1.08, 0.92, 0.96)
    head.add(skull)

    const plate = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), face)
    plate.scale.set(0.86, 0.68, 0.5)
    plate.position.set(0, -0.02, 0.5)
    head.add(plate)

    const featureMat = glow.clone()
    const arc = (radius, tube, start, len) => new THREE.TorusGeometry(radius, tube, 12, 40, len)
    const mkEye = (x) => {
      const m = new THREE.Mesh(arc(0.11, 0.028, 0, Math.PI), featureMat) // ∩
      m.position.set(x, 0.12, 0.945)
      return m
    }
    head.add(mkEye(-0.3), mkEye(0.3))
    const smile = new THREE.Mesh(arc(0.2, 0.03, 0, Math.PI), featureMat) // ∪
    smile.rotation.z = Math.PI
    smile.position.set(0, -0.14, 0.955)
    head.add(smile)

    const mkEar = (side) => {
      const g = new THREE.Group()
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.3, 40), shellDark)
      cup.rotation.z = Math.PI / 2
      g.add(cup)
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 40), featureMat)
      ring.rotation.z = Math.PI / 2
      ring.position.x = side * 0.17
      g.add(ring)
      g.position.set(side * 1.04, -0.02, -0.02)
      return g
    }
    head.add(mkEar(-1), mkEar(1))

    // ----- corps -----
    const body = new THREE.Group()
    body.position.y = -0.95
    robot.add(body)

    const torso = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), shell)
    torso.scale.set(0.8, 0.98, 0.7)
    body.add(torso)

    const chestPlate = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), face)
    chestPlate.scale.set(0.5, 0.5, 0.2)
    chestPlate.position.set(0, 0.12, 0.62)
    body.add(chestPlate)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 20, 56), heart)
    ring.position.set(0, 0.12, 0.8)
    body.add(ring)

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.3, 32), shellDark)
    neck.position.y = 0.95
    body.add(neck)

    const mkArm = (side) => {
      const pivot = new THREE.Group()
      pivot.position.set(side * 0.9, 0.5, 0)
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 24), shellDark)
      pivot.add(shoulder)
      const arm = new THREE.Group()
      const seg = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.6, 12, 24), shell)
      seg.position.y = -0.42
      arm.add(seg)
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), shell)
      hand.position.y = -0.92
      arm.add(hand)
      pivot.add(arm)
      pivot.userData.arm = arm
      return pivot
    }
    const armL = mkArm(-1)
    const armR = mkArm(1)
    body.add(armL, armR)

    // sous le robot : petit halo de propulsion
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(0.75, 48),
      new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    halo.rotation.x = -Math.PI / 2
    halo.position.set(0, -2.45, 0)
    robot.add(halo)

    // ----- interaction -----
    const target = { x: 0, y: 0 }
    const look = { x: 0, y: 0 }
    let hover = false
    let waveUntil = waveOnLoad ? 3.2 : 0
    let jump = 0
    let jumpV = 0
    let pink = false
    const tint = new THREE.Color()
    const mix = { v: 0 }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height * 0.35
      target.x = THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth * 0.45), -1, 1)
      target.y = THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1)
    }
    const onEnter = () => { hover = true }
    const onLeave = () => { hover = false }
    const onClick = () => {
      pink = !pink
      jumpV = 4.2
      waveUntil = clock.elapsedTime + 1.6
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('click', onClick)

    // ----- boucle de rendu (en pause hors écran) -----
    let lastT = performance.now()
    let elapsed = 0
    const clock = { get elapsedTime() { return elapsed } }
    let raf = 0
    let visible = true

    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      const now = performance.now()
      const dt = Math.min((now - lastT) / 1000, 0.05)
      lastT = now
      elapsed += dt
      const t = elapsed

      // flottement
      robot.position.y = Math.sin(t * 1.5) * 0.09 + jump
      robot.rotation.z = Math.sin(t * 0.9) * 0.025
      halo.scale.setScalar(1 + Math.sin(t * 1.5) * 0.08)

      // saut au clic
      jumpV -= 14 * dt
      jump = Math.max(0, jump + jumpV * dt)
      if (jump === 0 && jumpV < 0) jumpV = 0

      // regard
      look.x += (target.x - look.x) * Math.min(1, dt * 5)
      look.y += (target.y - look.y) * Math.min(1, dt * 5)
      head.rotation.y = look.x * 0.75
      head.rotation.x = look.y * 0.4
      body.rotation.y = look.x * 0.28
      head.position.x = look.x * 0.06

      // bras : un salue, l'autre balance doucement
      const waving = hover || t < waveUntil
      const wave = waving ? Math.sin(t * 9) * 0.28 : 0
      const targetZ = waving ? -2.35 + wave : -0.18 + Math.sin(t * 1.5) * 0.05
      armR.rotation.z += (-targetZ - armR.rotation.z) * Math.min(1, dt * 8) // côté droit à l'écran
      armR.rotation.z = THREE.MathUtils.clamp(armR.rotation.z, -3, 3)
      armL.rotation.z = -0.18 - Math.sin(t * 1.5 + 1) * 0.05
      armL.rotation.x = Math.sin(t * 1.1) * 0.05

      // couleur du cœur et des traits lumineux
      mix.v += ((pink ? 1 : 0) - mix.v) * Math.min(1, dt * 6)
      tint.copy(CYAN).lerp(PINK, mix.v)
      heart.color.copy(tint)
      heart.emissive.copy(tint)
      featureMat.color.copy(tint)
      featureMat.emissive.copy(tint)
      rimC.color.copy(tint)

      renderer.render(scene, camera)
    }

    if (reduce) {
      resize()
      renderer.render(scene, camera)
    } else {
      frame()
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.05 })
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('click', onClick)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose())
      })
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [waveOnLoad])

  return <div ref={host} className={`robot3d ${className}`} role="img" aria-label="Robot 3D" />
}
