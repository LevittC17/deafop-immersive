import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const sceneStops = [
  { poster: '/assets/world/campus-arrival-poster.webp', video: '/assets/videos/immersive/01-arrival.mp4', selector: '.world-hero', z: 0 },
  { poster: '/assets/world/sports-practice.webp', video: '/assets/videos/immersive/02-sports.mp4', selector: '#sports-course', z: -18 },
  { poster: '/assets/world/pastry-enterprise.webp', video: '/assets/videos/immersive/03-pastry.mp4', selector: '#pastry-course', z: -40 },
  { poster: '/assets/world/technology-learning.webp', video: '/assets/videos/immersive/04-technology.mp4', selector: '#technology-course', z: -62 },
  { poster: '/assets/world/campus-connection-poster.webp', video: '/assets/videos/immersive/05-showcase.mp4', selector: '#world-showcase', z: -84 },
]

type SceneStop = (typeof sceneStops)[number]
type SceneMedia = {
  stop: SceneStop
  video: HTMLVideoElement
  material: THREE.MeshBasicMaterial
  videoTexture: THREE.VideoTexture | null
}

export default function ImmersiveWorld() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const activeVideoRef = useRef<HTMLVideoElement | null>(null)
  const soundEnabledRef = useRef(false)
  const [soundEnabled, setSoundEnabled] = useState(false)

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
    const media: SceneMedia[] = []
    const loader = new THREE.TextureLoader()
    void Promise.all(sceneStops.map(({ poster }) => loader.loadAsync(poster))).then((posters) => {
      if (!active) {
        posters.forEach((texture) => texture.dispose())
        return
      }

      posters.forEach((poster, index) => {
        poster.colorSpace = THREE.SRGBColorSpace
        poster.anisotropy = renderer.capabilities.getMaxAnisotropy()

        const stop = sceneStops[index]
        const material = new THREE.MeshBasicMaterial({ map: poster, toneMapped: false })
        const plate = new THREE.Mesh(new THREE.PlaneGeometry(21.2, 11.925), material)
        plate.position.set(0, 0, stop.z)
        plate.name = `photoreal-learning-scene-${index + 1}`
        scene.add(plate)

        const video = document.createElement('video')
        video.src = stop.video
        video.crossOrigin = 'anonymous'
        video.playsInline = true
        video.muted = true
        video.loop = true
        video.preload = 'none'
        video.setAttribute('aria-hidden', 'true')
        const item: SceneMedia = { stop, video, material, videoTexture: null }
        const showVideoFrame = () => {
          if (!active || item.videoTexture || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return
          const texture = new THREE.VideoTexture(video)
          texture.colorSpace = THREE.SRGBColorSpace
          texture.minFilter = THREE.LinearFilter
          texture.magFilter = THREE.LinearFilter
          item.videoTexture = texture
          material.map = texture
          material.needsUpdate = true
          poster.dispose()
        }
        video.addEventListener('loadeddata', showVideoFrame)
        media.push(item)
      })
      renderer.render(scene, camera)
      // The viewport observer can fire before poster textures finish loading.
      // Start whichever scene is already visible once its video element exists.
      const visibleScene = [...visibleSections.values()].sort((a, b) => b.ratio - a.ratio)[0]?.index ?? -1
      activeMediaIndex = -1
      activateScene(visibleScene)
    }).catch((error: unknown) => {
      console.error('Unable to load immersive learning scene posters', error)
    })

    const render = () => {
      camera.lookAt(camera.position.x * 0.14, camera.position.y * 0.14, camera.position.z - 15)
      renderer.render(scene, camera)
    }

    const journey = document.querySelector('.world-journey')
    const showcase = document.querySelector('#world-showcase')
    const cameraJourney = journey && showcase ? gsap.timeline({
      scrollTrigger: {
        trigger: journey,
        start: 'top top',
        endTrigger: showcase,
        end: 'top top',
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    })
      .to(camera.position, { x: 2.1, y: 0, z: -3, duration: 1, ease: 'none' })
      .to(camera.position, { x: -2.1, y: 0, z: -25, duration: 1, ease: 'none' })
      .to(camera.position, { x: 2.1, y: 0, z: -47, duration: 1, ease: 'none' })
      .to(camera.position, { x: 0, y: 0, z: -69, duration: 1, ease: 'none' }) : null

    const chapterReveals = [...document.querySelectorAll<HTMLElement>('.world-chapter-copy')].flatMap((copy, index) => {
      const chapter = copy.closest('.world-chapter')
      if (!chapter) return []
      const entranceX = index === 1 ? -28 : 28
      return [gsap.fromTo(copy,
        { autoAlpha: 0, x: entranceX, y: 22 },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: { trigger: chapter, start: 'top 78%', end: 'top 47%', scrub: 0.45 },
        },
      )]
    })

    const visibleSections = new Map<Element, { index: number; ratio: number }>()
    let activeMediaIndex = -1
    const activateScene = (nextIndex: number) => {
      if (nextIndex === activeMediaIndex) return
      media[activeMediaIndex]?.video.pause()
      if (media[activeMediaIndex]) {
        try {
          media[activeMediaIndex].video.currentTime = 0
        } catch {
          // The video may not have loaded metadata yet.
        }
      }
      activeMediaIndex = nextIndex
      const next = media[nextIndex]
      activeVideoRef.current = next?.video ?? null
      if (!next) return

      next.video.muted = !soundEnabledRef.current
      void next.video.play().then(() => {
        if (activeMediaIndex !== nextIndex) next.video.pause()
      }).catch(() => {
        // The still image remains visible if the browser blocks video playback.
      })
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = sceneStops.findIndex(({ selector }) => document.querySelector(selector) === entry.target)
        if (index < 0) return
        if (entry.isIntersecting) visibleSections.set(entry.target, { index, ratio: entry.intersectionRatio })
        else visibleSections.delete(entry.target)
      })
      const nextScene = [...visibleSections.values()].sort((a, b) => b.ratio - a.ratio)[0]?.index ?? -1
      activateScene(nextScene)
    }, { rootMargin: '10% 0px 10% 0px', threshold: [0.15, 0.3, 0.5, 0.7] })

    sceneStops.forEach(({ selector }) => {
      const section = document.querySelector(selector)
      if (section) observer.observe(section)
    })

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: true, lerp: 0.085 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => {
      lenis.raf(time * 1000)
      render()
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    window.addEventListener('resize', resize)
    ScrollTrigger.refresh()

    return () => {
      active = false
      observer.disconnect()
      activeVideoRef.current = null
      window.removeEventListener('resize', resize)
      cameraJourney?.scrollTrigger?.kill()
      cameraJourney?.kill()
      chapterReveals.forEach((reveal) => {
        reveal.scrollTrigger?.kill()
        reveal.kill()
      })
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      gsap.ticker.remove(tick)
      media.forEach(({ video, videoTexture }) => {
        video.pause()
        video.removeAttribute('src')
        video.load()
        if (videoTexture) videoTexture.dispose()
      })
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

  const toggleSound = () => {
    const nextState = !soundEnabledRef.current
    soundEnabledRef.current = nextState
    if (activeVideoRef.current) activeVideoRef.current.muted = !nextState
    setSoundEnabled(nextState)
  }

  return <>
    <div className="world-scene" aria-hidden="true"><canvas ref={canvasRef} /></div>
    <button className="world-sound-toggle" type="button" aria-pressed={soundEnabled} onClick={toggleSound}>
      <span aria-hidden="true">{soundEnabled ? '♫' : '♪'}</span> Sound {soundEnabled ? 'on' : 'off'}
    </button>
  </>
}
