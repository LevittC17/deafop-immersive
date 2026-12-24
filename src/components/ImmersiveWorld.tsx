import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const photoStops = [
  { src: '/assets/world/campus-arrival-poster.webp', z: 0 },
  { src: '/assets/world/sports-practice.webp', z: -18 },
  { src: '/assets/world/pastry-enterprise.webp', z: -40 },
  { src: '/assets/world/technology-learning.webp', z: -62 },
]

export default function ImmersiveWorld() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#dceff4')
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 160)
    camera.position.set(0, 0, 15)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const width = Math.max(1, bounds.width)
      const height = Math.max(1, bounds.height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      renderer.render(scene, camera)
    }
    resize()

    let active = true
    const loader = new THREE.TextureLoader()
    void Promise.all(photoStops.map(({ src }) => loader.loadAsync(src))).then((textures) => {
      if (!active) {
        textures.forEach((texture) => texture.dispose())
        return
      }
      textures.forEach((texture, index) => {
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
        const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
        const plate = new THREE.Mesh(new THREE.PlaneGeometry(21.2, 11.925), material)
        plate.position.set(0, 0, photoStops[index].z)
        plate.name = `photoreal-learning-scene-${index + 1}`
        scene.add(plate)
      })
      renderer.render(scene, camera)
    }).catch((error: unknown) => {
      console.error('Unable to load immersive learning scenes', error)
    })

    let frame = 0
    const render = () => {
      camera.lookAt(camera.position.x * 0.14, camera.position.y * 0.14, camera.position.z - 15)
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(render)
    }
    frame = window.requestAnimationFrame(render)

    const cameraMoves = [
      { selector: '#sports-course', x: 2.1, z: -3 },
      { selector: '#pastry-course', x: -2.1, z: -25 },
      { selector: '#technology-course', x: 2.1, z: -47 },
    ].flatMap(({ selector, x, z }) => {
      const chapter = document.querySelector(selector)
      return chapter ? [gsap.to(camera.position, {
        x,
        y: 0,
        z,
        ease: 'none',
        overwrite: 'auto',
        scrollTrigger: { trigger: chapter, start: 'top 72%', end: 'top 30%', scrub: 1 },
      })] : []
    })

    const raf = (time: number) => lenis.raf(time * 1000)
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: true, lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    window.addEventListener('resize', resize)
    ScrollTrigger.refresh()

    return () => {
      active = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      cameraMoves.forEach((move) => {
        move.scrollTrigger?.kill()
        move.kill()
      })
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      gsap.ticker.remove(raf)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => {
            if (material instanceof THREE.MeshBasicMaterial) material.map?.dispose()
            material.dispose()
          })
        }
      })
      renderer.dispose()
    }
  }, [])

  return <div className="world-scene" aria-hidden="true"><canvas ref={canvasRef} /></div>
}
