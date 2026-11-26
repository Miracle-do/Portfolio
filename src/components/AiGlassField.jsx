import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Champ de tuiles en « verre liquide » 3D affichant des logos d'IA.
 * - une seule draw call (InstancedBufferGeometry), tout est animé dans les shaders
 * - chaque tuile se retourne régulièrement et change de logo
 * - les tuiles réagissent au curseur (répulsion + rotation) et à la parallaxe caméra
 */

const SVGS = import.meta.glob('../assets/ai/*.svg', { query: '?raw', import: 'default', eager: true })

const GRID = 8
const CELL = 256
const CAM_Z = 14
const FOV = 45

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uCount;
  uniform vec2 uHalf;
  uniform vec2 uMouse;
  uniform float uSizeScale;

  attribute vec3 aOffset;
  attribute vec4 aSeed;   // x: phase, y: vitesse de dérive, z: axe de rotation, w: inclinaison
  attribute vec4 aInfo;   // x: id, y: taille, z: période de changement, w: déphasage

  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vViewPos;
  varying vec4 vSeed;
  varying float vIconA;
  varying float vIconB;
  varying float vFlip;
  varying float vPush;

  const float PI = 3.14159265359;

  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453123); }

  float pickIcon(float id, float cycle) {
    return floor(hash(id * 13.73 + cycle * 7.31) * uCount);
  }

  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }

  void main() {
    vUv = uv;
    vSeed = aSeed;

    // --- chronologie : changement de logo toutes les "période" secondes, avec retournement ---
    float t = uTime * uSpeed + aInfo.w * aInfo.z;
    float cycle = floor(t / aInfo.z);
    float local = fract(t / aInfo.z);
    float flipT = smoothstep(0.84, 1.0, local);
    flipT = flipT * flipT * (3.0 - 2.0 * flipT);
    vFlip = flipT;

    float a = pickIcon(aInfo.x, cycle);
    float b = pickIcon(aInfo.x, cycle + 1.0);
    if (b == a) b = mod(b + 1.0, uCount);
    vIconA = a;
    vIconB = b;

    // --- ondulation « liquide » de la surface ---
    vec2 q = position.xy;
    float ph = aInfo.w * 6.2831;
    float wob = 0.035;
    float z = sin(q.x * 6.0 + uTime * 1.3 + ph) * wob + cos(q.y * 5.0 + uTime * 1.1 + aSeed.x * 6.0) * wob;
    float dzdx = cos(q.x * 6.0 + uTime * 1.3 + ph) * 6.0 * wob;
    float dzdy = -sin(q.y * 5.0 + uTime * 1.1 + aSeed.x * 6.0) * 5.0 * wob;
    vec3 n = normalize(vec3(-dzdx, -dzdy, 1.0));

    float squish = 1.0 + 0.07 * sin(flipT * PI);
    float size = aInfo.y * uSizeScale * squish;
    vec3 p = vec3(q, z) * size;

    // --- position dans l'espace (réparti sur tout l'écran, quelle que soit la forme) ---
    float depth = CAM_Z - aOffset.z;
    vec3 base = vec3(aOffset.xy * uHalf * depth, aOffset.z);
    float sp = aSeed.y;
    base += vec3(
      sin(uTime * 0.25 * sp + ph),
      cos(uTime * 0.21 * sp + ph * 1.3),
      sin(uTime * 0.17 * sp + ph * 0.7)
    ) * vec3(0.38, 0.32, 0.5);

    // --- réaction au curseur ---
    vec2 mw = uMouse * uHalf * depth;
    vec2 d = base.xy - mw;
    float dist = length(d);
    float push = exp(-dist * dist / 5.5);
    vPush = push;
    base.xy += (dist > 0.001 ? d / dist : vec2(0.0)) * push * 1.1;
    base.z += push * 1.4;

    // --- rotations : inclinaison fixe + balancement + retournement + réaction curseur ---
    float flipAngle = flipT * PI;
    float sway = sin(uTime * 0.45 + ph) * 0.28 + push * 0.9;
    mat3 R = rotZ((aSeed.w - 0.5) * 0.6) * (aSeed.z > 0.5 ? rotY(flipAngle + sway) * rotX(0.18 * sin(uTime * 0.3 + ph))
                                                         : rotX(flipAngle + sway) * rotY(0.22 * sin(uTime * 0.3 + ph)));
    vec3 world = base + R * p;
    vN = normalize(mat3(viewMatrix) * (R * n));
    vec4 mv = viewMatrix * vec4(world, 1.0);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`.replace('CAM_Z', CAM_Z.toFixed(1))

const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uGrid;

  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vViewPos;
  varying vec4 vSeed;
  varying float vIconA;
  varying float vIconB;
  varying float vFlip;
  varying float vPush;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  vec4 sampleIcon(float idx, vec2 uv) {
    idx = floor(idx + 0.5);
    float col = mod(idx, uGrid);
    float row = floor(idx / uGrid);
    vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    vec2 cuv = clamp(uv, 0.0, 1.0);
    vec2 a = vec2(col + cuv.x, uGrid - 1.0 - row + cuv.y) / uGrid;
    return texture2D(uAtlas, a) * inside.x * inside.y;
  }

  void main() {
    vec2 c = vUv - 0.5;
    float rr = 0.24;
    float d = sdRoundBox(c, vec2(0.5), rr);
    float aa = fwidth(d) * 1.2;
    float mask = 1.0 - smoothstep(-aa, aa, d);
    if (mask < 0.003) discard;

    vec3 N = normalize(vN);
    vec3 V = normalize(-vViewPos);
    float facing = abs(dot(N, V));
    float fres = pow(1.0 - facing, 2.4);

    // ---- corps de verre : teinte translucide + lueur interne ----
    float vary = 0.5 + 0.5 * sin(uTime * 0.3 + vSeed.x * 6.2831);
    vec3 tintA = vec3(0.16, 0.30, 0.62);
    vec3 tintB = vec3(0.42, 0.22, 0.70);
    vec3 glass = mix(tintA, tintB, clamp(vUv.y * 0.7 + vary * 0.3, 0.0, 1.0)) * 0.13;
    glass *= 0.55 + 0.45 * (1.0 - clamp(length(c) * 1.5, 0.0, 1.0));

    // ---- reflet diagonal qui glisse sur la surface ----
    float diag = c.x + c.y * 0.8;
    float travel = fract(uTime * 0.07 + vSeed.y * 0.37) * 2.6 - 1.3;
    float band = exp(-pow((diag - travel) * 6.5, 2.0));
    glass += band * vec3(0.55, 0.75, 1.0) * 0.20;

    // ---- liseré lumineux irisé (effet "liquid glass") ----
    float inner = -d;
    float rimBand = 1.0 - smoothstep(0.0, 0.05, inner);
    float rimDir = dot(normalize(c + 1e-5), normalize(vec2(-0.6, 0.8))) * 0.5 + 0.5;
    float rim = rimBand * (0.30 + 0.95 * pow(rimDir, 2.2));
    float ang = atan(c.y, c.x) / 6.2831853;
    vec3 irid = 0.55 + 0.45 * cos(6.2831853 * (vec3(0.0, 0.33, 0.67) + ang + uTime * 0.04 + vSeed.x));
    vec3 rimCol = mix(vec3(0.85, 0.93, 1.0), irid, 0.55) * rim;

    // ---- reflet spéculaire + fresnel ----
    vec3 L = normalize(vec3(-0.5, 0.7, 0.6));
    float spec = pow(max(dot(reflect(-L, N), V), 0.0), 26.0);
    vec3 fresCol = fres * vec3(0.55, 0.72, 1.0) * 0.45;

    // ---- logo : réfraction légère + aberration chromatique ----
    float flipped = step(0.5, vFlip);
    float idx = mix(vIconA, vIconB, flipped);
    vec2 iuv = (vUv - 0.5) / 0.60 + 0.5;
    iuv.x = mix(iuv.x, 1.0 - iuv.x, flipped);          // le verso est vu en miroir : on corrige
    vec2 refr = N.xy * 0.05 + vec2(sin(vUv.y * 9.0 + uTime) , cos(vUv.x * 9.0 + uTime)) * 0.006;
    vec2 dir = (iuv - 0.5);
    float ca = 0.010 + fres * 0.035 + vPush * 0.02;
    vec4 sr = sampleIcon(idx, iuv + refr + dir * ca);
    vec4 sg = sampleIcon(idx, iuv + refr);
    vec4 sb = sampleIcon(idx, iuv + refr - dir * ca);
    vec3 icon = vec3(sr.r * sr.a, sg.g * sg.a, sb.b * sb.a);
    float iconA = sg.a;

    vec3 col = glass + rimCol + fresCol + spec * 0.55 + icon * (0.95 + vPush * 0.4);
    col += vec3(0.5, 0.7, 1.0) * iconA * 0.10;           // halo doux autour du logo
    col = min(col, vec3(1.0));

    // fondu avec la distance + atténuation pendant le retournement (tranche)
    float depthFade = clamp(1.25 - (-vViewPos.z - 8.0) / 34.0, 0.18, 1.0);
    float edgeOn = 1.0 - 0.55 * smoothstep(0.55, 0.0, facing);
    float alpha = mask * uOpacity * depthFade * edgeOn;

    gl_FragColor = vec4(col, alpha);
  }
`

function buildAtlas() {
  const entries = Object.entries(SVGS).slice(0, GRID * GRID)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = GRID * CELL
  const ctx = canvas.getContext('2d')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.NoColorSpace
  tex.anisotropy = 4
  tex.generateMipmaps = true
  tex.minFilter = THREE.LinearMipmapLinearFilter

  const jobs = entries.map(
    ([, svg], i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.onload = () => {
          const col = i % GRID
          const row = Math.floor(i / GRID)
          const pad = CELL * 0.1
          ctx.drawImage(img, col * CELL + pad, row * CELL + pad, CELL - pad * 2, CELL - pad * 2)
          resolve()
        }
        img.onerror = resolve
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
      }),
  )
  return { tex, count: entries.length, ready: Promise.all(jobs).then(() => (tex.needsUpdate = true)) }
}

export default function AiGlassField() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return // pas de WebGL : le dégradé CSS du hero reste en place
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 760
    const modest = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.6))
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)
    camera.position.set(0, 0, CAM_Z)

    const atlas = buildAtlas()

    // ---- instances ----
    const N = small ? (modest ? 70 : 100) : modest ? 160 : 260
    const base = new THREE.PlaneGeometry(1, 1, 10, 10)
    const geo = new THREE.InstancedBufferGeometry()
    geo.index = base.index
    geo.setAttribute('position', base.attributes.position)
    geo.setAttribute('uv', base.attributes.uv)
    geo.instanceCount = N

    const offset = new Float32Array(N * 3)
    const seed = new Float32Array(N * 4)
    const info = new Float32Array(N * 4)
    let s = 1337
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < N; i++) {
      // répartition en couches de profondeur, légèrement décalées pour limiter les superpositions
      offset[i * 3] = (rnd() * 2 - 1) * 1.18
      offset[i * 3 + 1] = (rnd() * 2 - 1) * 1.18
      offset[i * 3 + 2] = -16 + rnd() * 19
      seed.set([rnd(), 0.5 + rnd() * 1.1, rnd(), rnd()], i * 4)
      info.set([i + 1, 0.85 + rnd() * 1.25, 5 + rnd() * 6, rnd()], i * 4)
    }
    geo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offset, 3))
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4))
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4))

    const uniforms = {
      uTime: { value: 0 },
      uSpeed: { value: reduced ? 0.15 : 1 },
      uCount: { value: Math.max(atlas.count, 1) },
      uHalf: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uSizeScale: { value: 1 },
      uAtlas: { value: atlas.tex },
      uOpacity: { value: 0.9 },
      uGrid: { value: GRID },
    }
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
    const mesh = new THREE.Mesh(geo, material)
    mesh.frustumCulled = false
    scene.add(mesh)

    // ---- taille / interaction ----
    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const th = Math.tan((FOV * Math.PI) / 360)
      uniforms.uHalf.value.set(th * camera.aspect, th)
      uniforms.uSizeScale.value = THREE.MathUtils.clamp(camera.aspect / 1.7, 0.6, 1.05)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const target = new THREE.Vector2(0, 0)
    const mouse = new THREE.Vector2(9, 9)
    const onMove = (e) => {
      const r = host.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * 2 - 1
      const y = -(((e.clientY - r.top) / r.height) * 2 - 1)
      if (Math.abs(x) <= 1.05 && Math.abs(y) <= 1.05) {
        target.set(x, y)
        mouse.set(x, y)
      } else {
        mouse.set(9, 9)
      }
    }
    const onLeave = () => mouse.set(9, 9)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    // ---- boucle (suspendue hors écran / onglet masqué) ----
    let raf = 0
    let running = false
    let visible = true
    const clock = new THREE.Clock()
    const smoothMouse = new THREE.Vector2(9, 9)
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(clock.getDelta(), 0.05)
      uniforms.uTime.value += dt
      // parallaxe douce de la caméra
      camera.position.x += (target.x * 1.1 - camera.position.x) * 0.04
      camera.position.y += (target.y * 0.7 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
      // curseur lissé (on évite le saut quand il quitte la zone)
      if (mouse.x > 5) smoothMouse.set(9, 9)
      else if (smoothMouse.x > 5) smoothMouse.copy(mouse)
      else smoothMouse.lerp(mouse, 0.18)
      uniforms.uMouse.value.copy(smoothMouse)
      renderer.render(scene, camera)
    }
    const start = () => {
      if (running || !visible || document.hidden) return
      running = true
      clock.getDelta()
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(host)
    const onVis = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVis)

    atlas.ready.then(() => {
      host.classList.add('is-ready')
      start()
    })

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      geo.dispose()
      base.dispose()
      material.dispose()
      atlas.tex.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} className="glassfield" aria-hidden="true" />
}
