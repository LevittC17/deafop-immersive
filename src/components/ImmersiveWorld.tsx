import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export type HeaderTheme = 'hero' | 'cinema' | 'light'

type ScrimDirection = 'right' | 'left' | 'none'
type TransitionStyle = 'crossfade' | 'ball-iris'

type SceneConfig = {
  id: string
  number: string
  label: string
  selector: string
  folder: string
  frameCount: number
  poster: string
  scrim: ScrimDirection
  mobileFocalX: number
  transitionOut: TransitionStyle
}

const SCENES: SceneConfig[] = [
  {
    id: 'arrival',
    number: '01',
    label: 'Arrival',
    selector: '#world-hero',
    folder: '/assets/frames/scene-01',
    frameCount: 72,
    poster: '/assets/world/campus-arrival-poster.webp',
    scrim: 'right',
    mobileFocalX: 0.25,
    transitionOut: 'crossfade',
  },
  {
    id: 'sports',
    number: '02',
    label: 'Life skills',
    selector: '#sports-course',
    folder: '/assets/frames/scene-02',
    frameCount: 84,
    poster: '/assets/world/sports-practice.webp',
    scrim: 'right',
    mobileFocalX: 0.36,
    transitionOut: 'ball-iris',
  },
  {
    id: 'pastry',
    number: '03',
    label: 'Entrepreneurship',
    selector: '#pastry-course',
    folder: '/assets/frames/scene-03',
    frameCount: 96,
    poster: '/assets/world/pastry-enterprise.webp',
    scrim: 'left',
    mobileFocalX: 0.54,
    transitionOut: 'crossfade',
  },
  {
    id: 'technology',
    number: '04',
    label: 'Vocational',
    selector: '#technology-course',
    folder: '/assets/frames/scene-04',
    frameCount: 72,
    poster: '/assets/world/technology-learning.webp',
    scrim: 'right',
    mobileFocalX: 0.45,
    transitionOut: 'crossfade',
  },
  {
    id: 'showcase',
    number: '05',
    label: 'Community',
    selector: '#world-showcase',
    folder: '/assets/frames/scene-05',
    frameCount: 72,
    poster: '/assets/world/campus-connection-poster.webp',
    scrim: 'none',
    mobileFocalX: 0.44,
    transitionOut: 'crossfade',
  },
]

const TRANSITION_WINDOW = 0.18

function frameUrl(folder: string, index: number) {
  return `${folder}/frame-${String(index + 1).padStart(3, '0')}.webp`
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load ${src}`))
    img.src = src
  })
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  mobileFocalX: number,
  scaleBoost = 1,
) {
  const imgW = img.naturalWidth || img.width
  const imgH = img.naturalHeight || img.height
  if (!imgW || !imgH) return

  const canvasAspect = canvasWidth / canvasHeight
  const imgAspect = imgW / imgH

  let drawW: number
  let drawH: number
  if (canvasAspect > imgAspect) {
    drawW = canvasWidth * scaleBoost
    drawH = (canvasWidth / imgAspect) * scaleBoost
  } else {
    drawH = canvasHeight * scaleBoost
    drawW = canvasHeight * imgAspect * scaleBoost
  }

  const extraX = drawW - canvasWidth
  const focalX = canvasAspect < 1.1 ? mobileFocalX : 0.5
  const offsetX = -extraX * focalX
  const offsetY = -(drawH - canvasHeight) * 0.5

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
}

function getBestFrame(
  frames: (HTMLImageElement | null)[],
  poster: HTMLImageElement | null,
  index: number,
): HTMLImageElement | null {
  if (frames[index]) return frames[index]
  for (let offset = 1; offset < 12; offset += 1) {
    if (index - offset >= 0 && frames[index - offset]) return frames[index - offset]
    if (index + offset < frames.length && frames[index + offset]) return frames[index + offset]
  }
  return poster
}

export default function ImmersiveWorld({
  headerTheme,
  onHeaderThemeChange,
}: {
  headerTheme: HeaderTheme
  onHeaderThemeChange: (theme: HeaderTheme) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const railFillRef = useRef<HTMLDivElement | null>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const [activeScene, setActiveScene] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let active = true
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75)

    const posters: (HTMLImageElement | null)[] = SCENES.map(() => null)
    const frameBank: (HTMLImageElement | null)[][] = SCENES.map((scene) =>
      Array.from({ length: scene.frameCount }, () => null),
    )

    let targetTimeline = 0
    let displayTimeline = 0
    let lastDrawnTimeline = -1
    let lastActiveScene = 0
    let lastHeaderTheme: HeaderTheme = 'hero'
    let needsRedraw = true

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = Math.max(1, Math.round(bounds.width))
      height = Math.max(1, Math.round(bounds.height))
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      needsRedraw = true
    }
    resize()

    const renderScene = (timelineValue: number) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 0.0001, timelineValue))
      const sceneIndex = Math.min(SCENES.length - 1, Math.floor(clamped))
      const localProgress = clamped - sceneIndex
      const scene = SCENES[sceneIndex]
      const frameIndex = Math.min(
        scene.frameCount - 1,
        Math.max(0, Math.floor(localProgress * (scene.frameCount - 1))),
      )

      const currentImg = prefersReducedMotion
        ? posters[sceneIndex]
        : getBestFrame(frameBank[sceneIndex], posters[sceneIndex], frameIndex)

      ctx.fillStyle = '#141a16'
      ctx.fillRect(0, 0, width, height)

      // Gentle optical drift (max 3%) keeps cinema alive without losing sharpness
      const subtleDrift = prefersReducedMotion ? 1 : 1 + localProgress * 0.03

      if (currentImg) {
        drawCoverImage(ctx, currentImg, width, height, scene.mobileFocalX, subtleDrift)
      }

      // Intentional transition into the next scene during the final 18% of each chapter
      const hasNext = sceneIndex < SCENES.length - 1
      if (hasNext && !prefersReducedMotion && localProgress > 1 - TRANSITION_WINDOW) {
        const rawT = (localProgress - (1 - TRANSITION_WINDOW)) / TRANSITION_WINDOW
        const easedT = rawT * rawT * (3 - 2 * rawT)
        const nextScene = SCENES[sceneIndex + 1]
        const nextImg = getBestFrame(frameBank[sceneIndex + 1], posters[sceneIndex + 1], 0)

        if (nextImg) {
          if (scene.transitionOut === 'ball-iris') {
            // Circular iris expanding from the center of the soccer ball into pastry dough
            const cx = width * (width / height < 1.1 ? 0.5 : 0.52)
            const cy = height * 0.5
            const maxRadius = Math.hypot(width, height) * 0.72
            const radius = Math.max(1, easedT * maxRadius)

            ctx.save()
            ctx.beginPath()
            ctx.arc(cx, cy, radius, 0, Math.PI * 2)
            ctx.clip()
            drawCoverImage(ctx, nextImg, width, height, nextScene.mobileFocalX, 1.03 - easedT * 0.03)
            ctx.restore()
          } else {
            ctx.save()
            ctx.globalAlpha = easedT
            drawCoverImage(ctx, nextImg, width, height, nextScene.mobileFocalX, 1.02 - easedT * 0.02)
            ctx.restore()
          }
        }
      }
    }

    // Load posters first so every chapter has an immediate crisp frame
    void Promise.all(
      SCENES.map((scene, index) =>
        loadImage(scene.poster)
          .then((img) => {
            if (!active) return
            posters[index] = img
            needsRedraw = true
          })
          .catch(() => undefined),
      ),
    )

    // Progressive frame preloader: scene 1 keyframes first, then remaining scenes in small batches
    if (!prefersReducedMotion) {
      const queue: { sceneIndex: number; frameIndex: number }[] = []
      // Pass 1: Scene 1 every 4th frame for instant scrub responsiveness
      for (let f = 0; f < SCENES[0].frameCount; f += 4) {
        queue.push({ sceneIndex: 0, frameIndex: f })
      }
      // Pass 2: First frame of scenes 2-5 so transitions are always ready
      for (let s = 1; s < SCENES.length; s += 1) {
        queue.push({ sceneIndex: s, frameIndex: 0 })
      }
      // Pass 3: Remaining frames of scene 1
      for (let f = 0; f < SCENES[0].frameCount; f += 1) {
        if (f % 4 !== 0) queue.push({ sceneIndex: 0, frameIndex: f })
      }
      // Pass 4: Remaining frames of scenes 2-5
      for (let s = 1; s < SCENES.length; s += 1) {
        for (let f = 1; f < SCENES[s].frameCount; f += 1) {
          queue.push({ sceneIndex: s, frameIndex: f })
        }
      }

      let cursor = 0
      const CONCURRENCY = 8
      const pump = () => {
        if (!active || cursor >= queue.length) return
        const job = queue[cursor]
        cursor += 1
        const scene = SCENES[job.sceneIndex]
        void loadImage(frameUrl(scene.folder, job.frameIndex))
          .then((img) => {
            if (!active) return
            frameBank[job.sceneIndex][job.frameIndex] = img
            if (Math.floor(displayTimeline) === job.sceneIndex || job.frameIndex === 0) {
              needsRedraw = true
            }
          })
          .catch(() => undefined)
          .finally(() => {
            if (active) pump()
          })
      }
      for (let i = 0; i < CONCURRENCY; i += 1) pump()
    }

    const journey = document.querySelector('.world-journey')
    const showcase = document.querySelector('#world-showcase')
    const pathwaysSection = document.querySelector('.world-lower-surface')

    const syncTimelineFromScroll = (progress: number) => {
      const clampedProgress = Math.max(0, Math.min(1, progress))
      targetTimeline = clampedProgress * SCENES.length

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clampedProgress})`
      }
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${clampedProgress})`
      }

      const nextSceneIdx = Math.min(SCENES.length - 1, Math.floor(targetTimeline))
      if (nextSceneIdx !== lastActiveScene) {
        lastActiveScene = nextSceneIdx
        setActiveScene(nextSceneIdx)
      }
    }

    const masterTrigger =
      journey && showcase
        ? ScrollTrigger.create({
            trigger: journey,
            start: 'top top',
            endTrigger: showcase,
            end: 'bottom bottom',
            invalidateOnRefresh: true,
            onUpdate: (self) => syncTimelineFromScroll(self.progress),
            onRefresh: (self) => syncTimelineFromScroll(self.progress),
          })
        : null

    // Adaptive 3-state navbar observer
    const updateHeaderTheme = () => {
      let nextTheme: HeaderTheme = 'hero'
      if (pathwaysSection) {
        const rect = pathwaysSection.getBoundingClientRect()
        if (rect.top <= 88) {
          nextTheme = 'light'
        } else if (window.scrollY > 36) {
          nextTheme = 'cinema'
        }
      } else if (window.scrollY > 36) {
        nextTheme = 'cinema'
      }
      if (nextTheme !== lastHeaderTheme) {
        lastHeaderTheme = nextTheme
        onHeaderThemeChange(nextTheme)
      }
    }
    updateHeaderTheme()

    // Subtle GSAP reveal for alternating chapter copy blocks
    const chapterReveals = prefersReducedMotion
      ? []
      : [...document.querySelectorAll<HTMLElement>('.world-chapter-copy')].flatMap((copy, index) => {
          const chapter = copy.closest('.world-chapter')
          if (!chapter) return []
          const entranceX = index === 1 ? -24 : 24
          return [
            gsap.fromTo(
              copy,
              { autoAlpha: 0.15, x: entranceX, y: 26 },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: chapter,
                  start: 'top 82%',
                  end: 'top 38%',
                  scrub: 0.45,
                },
              },
            ),
          ]
        })

    const lenis = prefersReducedMotion
      ? null
      : new Lenis({
          autoRaf: false,
          smoothWheel: true,
          syncTouch: true,
          lerp: 0.085,
          wheelMultiplier: 0.95,
        })
    lenisRef.current = lenis

    const onScroll = () => {
      ScrollTrigger.update()
      updateHeaderTheme()
    }

    if (lenis) {
      lenis.on('scroll', onScroll)
    } else {
      window.addEventListener('scroll', updateHeaderTheme, { passive: true })
    }

    const tick = (time: number) => {
      lenis?.raf(time * 1000)

      if (prefersReducedMotion) {
        displayTimeline = targetTimeline
      } else {
        const diff = targetTimeline - displayTimeline
        if (Math.abs(diff) > 0.0004) {
          displayTimeline += diff * 0.14
          needsRedraw = true
        } else if (displayTimeline !== targetTimeline) {
          displayTimeline = targetTimeline
          needsRedraw = true
        }
      }

      if (needsRedraw || Math.abs(displayTimeline - lastDrawnTimeline) > 0.0003) {
        renderScene(displayTimeline)
        lastDrawnTimeline = displayTimeline
        needsRedraw = false
      }
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.addEventListener('resize', resize)
    ScrollTrigger.refresh()

    return () => {
      active = false
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', updateHeaderTheme)
      masterTrigger?.kill()
      chapterReveals.forEach((reveal) => {
        reveal.scrollTrigger?.kill()
        reveal.kill()
      })
      if (lenis) {
        lenis.off('scroll', onScroll)
        lenis.destroy()
      }
      lenisRef.current = null
      gsap.ticker.remove(tick)
    }
  }, [onHeaderThemeChange])

  const scrollToScene = (selector: string) => {
    const target = document.querySelector<HTMLElement>(selector)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const currentScrim = SCENES[activeScene]?.scrim ?? 'right'

  return (
    <>
      <div className="world-scene" aria-hidden="true">
        <canvas ref={canvasRef} />
        <div
          className={`world-scrim world-scrim--right${currentScrim === 'right' ? ' is-active' : ''}`}
        />
        <div
          className={`world-scrim world-scrim--left${currentScrim === 'left' ? ' is-active' : ''}`}
        />
        <div className="world-scrim-top" />
        <div className="world-scrim-bottom" />
      </div>

      <aside
        className={`chapter-rail${headerTheme === 'light' ? ' is-hidden' : ''}`}
        aria-label="Story chapters"
        aria-hidden={headerTheme === 'light'}
      >
        <div className="chapter-rail-track" aria-hidden="true">
          <div className="chapter-rail-fill" ref={railFillRef} />
        </div>
        <div className="chapter-rail-items">
          {SCENES.map((scene, index) => (
            <button
              key={scene.id}
              type="button"
              tabIndex={headerTheme === 'light' ? -1 : 0}
              className={`chapter-rail-dot${activeScene === index ? ' is-active' : ''}`}
              onClick={() => scrollToScene(scene.selector)}
              aria-label={`Jump to ${scene.number} ${scene.label}`}
              aria-current={activeScene === index ? 'step' : undefined}
            >
              <span className="chapter-rail-label">{scene.label}</span>
              <span className="chapter-rail-pip" aria-hidden="true" />
            </button>
          ))}
        </div>
      </aside>

      <div className={`scroll-progress${headerTheme === 'light' ? ' is-hidden' : ''}`} aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressBarRef} />
      </div>
    </>
  )
}
