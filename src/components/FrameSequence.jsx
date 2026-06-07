import { useRef, useLayoutEffect, forwardRef } from 'react'

// Single product clip @ 24fps (1280×720) → 240 JPEGs of the Aura ring:
//   f001–f240 — the ring rotates from a sensor-side reveal, turns edge-on to
//   show its thin titanium profile, then opens into the orbiting-metrics hero.
const FRAME_COUNT = 240
// The clip ends on a clean hero frame — no loop tail, scrub the full sequence.
const MAX_FRAME_INDEX = 240
// Hold the final hero frame across the last 8% of scroll.
const SCRUB_END = 0.92

const frameUrl = (i) =>
  `/frames/f${String(i).padStart(3, '0')}.jpg`

const FrameSequence = forwardRef(function FrameSequence({ progressRef }, ref) {
  const canvasRef = useRef(null)
  const imagesRef = useRef([])
  const loadedRef = useRef(0)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    // Hi-DPI sizing
    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Browser default is 'low' — force crisp scaling on high-DPI displays.
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
    }
    setCanvasSize()

    // Load all frames
    const images = []
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image()
      img.src = frameUrl(i)
      img.onload = () => {
        loadedRef.current++
      }
      images.push(img)
    }
    imagesRef.current = images

    // draw a frame (cover fit)
    const drawFrame = (idx) => {
      const img = images[idx]
      if (!img || !img.complete) return
      const cw = window.innerWidth
      const ch = window.innerHeight
      const ir = img.width / img.height
      const cr = cw / ch
      let dw, dh, dx, dy
      if (ir > cr) {
        dh = ch
        dw = ch * ir
        dx = (cw - dw) / 2
        dy = 0
      } else {
        dw = cw
        dh = cw / ir
        dx = 0
        dy = (ch - dh) / 2
      }
      ctx.clearRect(0, 0, cw, ch)
      ctx.drawImage(img, dx, dy, dw, dh)
    }

    // map scroll progress -> frame index
    const render = (p) => {
      const clamped = Math.min(p / SCRUB_END, 1)
      const idx = Math.min(
        Math.round(clamped * (MAX_FRAME_INDEX - 1)),
        MAX_FRAME_INDEX - 1
      )
      drawFrame(idx)
    }

    // initial paint once first frame loads
    const firstPaint = setInterval(() => {
      if (loadedRef.current > 0) {
        render(progressRef.current || 0)
        clearInterval(firstPaint)
      }
    }, 50)

    // expose render to parent via ref
    if (ref) {
      ref.current = render
    }

    // redraw on resize
    const onResize = () => {
      setCanvasSize()
      render(progressRef.current || 0)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      clearInterval(firstPaint)
    }
  }, [ref, progressRef])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: '#08090d' }}
    />
  )
})

export default FrameSequence
