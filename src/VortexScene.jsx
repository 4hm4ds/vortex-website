import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export default function VortexScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = Math.max(container.clientWidth, 1)
    const height = Math.max(container.clientHeight, 1)

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.set(0, 0, 6)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.3
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.045
    controls.enableZoom = false
    controls.minDistance = 5.2
    controls.maxDistance = 8
    controls.enablePan = false
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.45

    // Main energy sphere — keeps the flowing-band shader you preferred.
    const geometry = new THREE.SphereGeometry(1.2, 128, 128)
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#B56CFF') },
        uDeep: { value: new THREE.Color('#10051F') }
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec3 vNormal;

        void main() {
          vPosition = position;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform vec3 uDeep;

        varying vec3 vPosition;
        varying vec3 vNormal;

        void main() {
          vec3 p = normalize(vPosition);

          float distortion =
            sin(p.x * 4.0 + uTime * 0.35) * 0.45 +
            sin(p.z * 5.0 - uTime * 0.35) * 0.35;

          float wave = sin(
            p.y * 26.0 +
            distortion * 2.5 +
            uTime * 1.3
          );

          float bands = 1.0 - smoothstep(0.02, 0.24, abs(wave));

          float broadLight = 0.5 +
            0.5 * sin(p.y * 7.0 + distortion + uTime * 0.7);

          float fresnel = pow(
            1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))),
            2.5
          );

          vec3 color = mix(uDeep, uColor, 0.10 + broadLight * 0.16);
          color += uColor * bands * 1.65;
          color += uColor * fresnel * 1.5;

          gl_FragColor = vec4(color, 1.0);
        }
      `
    })

    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Soft cyan halo behind the sphere.
    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = 256
    glowCanvas.height = 256
    const context = glowCanvas.getContext('2d')

    if (context) {
      const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
      gradient.addColorStop(0, 'rgba(181, 108, 255, 0.62)')
      gradient.addColorStop(0.3, 'rgba(150, 70, 245, 0.28)')
      gradient.addColorStop(0.68, 'rgba(112, 42, 190, 0.07)')
      gradient.addColorStop(1, 'rgba(0, 150, 255, 0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, 256, 256)
    }

    const glowTexture = new THREE.CanvasTexture(glowCanvas)
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    )
    glow.scale.set(4.8, 4.8, 1)
    glow.position.set(0, 0, -1.45)
    scene.add(glow)

    // Bright orbital rings.
    const ring1Group = new THREE.Group()
    ring1Group.rotation.set(1.1, 0.3, 0)
    scene.add(ring1Group)

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.016, 12, 240),
      new THREE.MeshBasicMaterial({
        color: 0xb56cff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      })
    )
    ring1Group.add(ring1)

    // This separate group rotates the marker around the ring's own plane.
    const markerOrbit = new THREE.Group()
    ring1Group.add(markerOrbit)

    const markerHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x9b4dff,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      })
    )
    markerHalo.position.set(1.75, 0, 0)
    markerOrbit.add(markerHalo)

    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        toneMapped: false
      })
    )
    marker.position.set(1.75, 0, 0)
    markerOrbit.add(marker)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.98, 0.01, 12, 240),
      new THREE.MeshBasicMaterial({
        color: 0xd7b5ff,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      })
    )
    ring2.rotation.set(0.7, -0.5, 0.4)
    scene.add(ring2)

    // Subtle scene lighting.
    scene.add(new THREE.AmbientLight(0x8ceeff, 1.2))
    const light = new THREE.PointLight(0x00d9ff, 24, 10)
    light.position.set(2, 2, 3)
    scene.add(light)

    // Fine particles around the sphere, kept small so they do not look like surface spots.
    const particleCount = 190
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.15 + Math.random() * 1.15
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x8ceeff,
        size: 0.018,
        transparent: true,
        opacity: 0.62,
        sizeAttenuation: true
      })
    )
    scene.add(particles)

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = container.clientWidth
      const nextHeight = container.clientHeight
      if (!nextWidth || !nextHeight) return

      camera.aspect = nextWidth / nextHeight
      camera.updateProjectionMatrix()
      renderer.setSize(nextWidth, nextHeight)
    })
    resizeObserver.observe(container)

    let animationId
    const clock = new THREE.Clock()

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      material.uniforms.uTime.value = elapsed
      markerOrbit.rotation.z = elapsed * 0.9
      ring2.rotation.z -= 0.0015
      particles.rotation.y += 0.00045
      markerHalo.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.12)

      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      resizeObserver.disconnect()
      controls.dispose()

      scene.traverse((object) => {
        object.geometry?.dispose()
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((item) => item.dispose())
          } else {
            object.material.dispose()
          }
        }
      })

      glowTexture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="vortex-3d-scene" ref={mountRef} />
}
