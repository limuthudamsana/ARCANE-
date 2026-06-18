import { useEffect, useRef } from 'react'

export default function GhostCursor({
  color = '#CBC3E3',
  brightness = 0.65,
  trailLength = 10,
  inertia = 0.25,
  grainIntensity = 0.015,
  bloomStrength = 0.12,
  bloomRadius = 0.45,
  bloomThreshold = 0.08,
  edgeIntensity = 0,
  fadeDelayMs = 120,
  fadeDurationMs = 600,
  zIndex = 5,
}) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (reduceMotion || coarsePointer) return undefined

    let cleanup = () => {}
    let cancelled = false

    async function setup() {
      const [
        { Scene },
        { OrthographicCamera },
        { WebGLRenderer },
        { Color },
        { Group },
        { Vector2 },
        { CircleGeometry },
        { MeshBasicMaterial },
        { Mesh },
      ] = await Promise.all([
        import('three/src/scenes/Scene.js'),
        import('three/src/cameras/OrthographicCamera.js'),
        import('three/src/renderers/WebGLRenderer.js'),
        import('three/src/math/Color.js'),
        import('three/src/objects/Group.js'),
        import('three/src/math/Vector2.js'),
        import('three/src/geometries/CircleGeometry.js'),
        import('three/src/materials/MeshBasicMaterial.js'),
        import('three/src/objects/Mesh.js'),
      ])
      if (cancelled || !mount.isConnected) return

      const scene = new Scene()
      const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 10)
      camera.position.z = 1

      const renderer = new WebGLRenderer({ alpha: true, antialias: true })
      renderer.setClearColor(0x000000, 0)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      mount.appendChild(renderer.domElement)

      const cursorColor = new Color(color).multiplyScalar(brightness)
      const group = new Group()
      const rings = Array.from({ length: trailLength }, (_, index) => {
        const opacity = Math.max(0.025, (1 - index / trailLength) * (0.16 + bloomStrength * 0.18))
        const radius = 0.028 + index * 0.006 + bloomRadius * 0.006
        const geometry = new CircleGeometry(radius, 42)
        const material = new MeshBasicMaterial({
          color: cursorColor,
          transparent: true,
          opacity,
          depthWrite: false,
        })
        const mesh = new Mesh(geometry, material)
        group.add(mesh)
        return mesh
      })

      scene.add(group)

      let width = 1
      let height = 1
      let animationId = 0
      let visible = false
      let lastMove = 0
      const target = new Vector2(0, 0)
      const current = new Vector2(0, 0)
      const trail = Array.from({ length: trailLength }, () => new Vector2(0, 0))

      function resize() {
        const rect = mount.getBoundingClientRect()
        width = Math.max(1, rect.width)
        height = Math.max(1, rect.height)
        renderer.setSize(width, height, false)
        camera.left = -width / height
        camera.right = width / height
        camera.top = 1
        camera.bottom = -1
        camera.updateProjectionMatrix()
      }

      function move(event) {
        const rect = mount.getBoundingClientRect()
        const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
        const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
        target.set(x * (width / height), y)
        visible = true
        lastMove = performance.now()
      }

      function leave() {
        lastMove = performance.now() - fadeDelayMs
      }

      function animate(now) {
        current.lerp(target, inertia)
        trail[0].lerp(current, 0.45)

        for (let index = 1; index < trail.length; index += 1) {
          trail[index].lerp(trail[index - 1], 0.36)
        }

        const idleFor = now - lastMove
        const fadeStart = fadeDelayMs
        const fadeEnd = fadeDelayMs + fadeDurationMs
        const fade = idleFor <= fadeStart ? 1 : Math.max(0, 1 - (idleFor - fadeStart) / (fadeEnd - fadeStart))

        rings.forEach((ring, index) => {
          const point = trail[index]
          ring.position.set(point.x, point.y, 0)
          const baseOpacity = Math.max(0.025, (1 - index / trailLength) * (0.16 + bloomStrength * 0.18))
          const grain = 1 + Math.sin(now * 0.002 + index * 1.7) * grainIntensity
          ring.material.opacity = visible ? baseOpacity * fade * grain : 0
          ring.scale.setScalar(1 + index * 0.03 + edgeIntensity * 0.02 + bloomThreshold * 0.02)
        })

        renderer.render(scene, camera)
        animationId = window.requestAnimationFrame(animate)
      }

      resize()
      window.addEventListener('resize', resize)
      mount.addEventListener('pointermove', move)
      mount.addEventListener('pointerleave', leave)
      animationId = window.requestAnimationFrame(animate)

      cleanup = () => {
        window.cancelAnimationFrame(animationId)
        window.removeEventListener('resize', resize)
        mount.removeEventListener('pointermove', move)
        mount.removeEventListener('pointerleave', leave)
        rings.forEach((ring) => {
          ring.geometry.dispose()
          ring.material.dispose()
        })
        renderer.dispose()
        renderer.domElement.remove()
      }
    }

    setup()

    return () => {
      cancelled = true
      cleanup()
    }
  }, [color, brightness, trailLength, inertia, grainIntensity, bloomStrength, bloomRadius, bloomThreshold, edgeIntensity, fadeDelayMs, fadeDurationMs])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden opacity-70 md:block"
      style={{ zIndex }}
    />
  )
}
