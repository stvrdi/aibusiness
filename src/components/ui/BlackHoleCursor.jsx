import { useEffect, useRef, useState } from 'react'

/**
 * Custom cursor: animated black hole with accretion disk.
 * Only enabled for fine pointers (mouse). Disabled for touch / reduced motion.
 */
export default function BlackHoleCursor() {
  const cursorRef = useRef(null)
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef({ x: -100, y: -100 })
  const rafRef = useRef(0)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }
    sync()

    finePointer.addEventListener('change', sync)
    reducedMotion.addEventListener('change', sync)
    return () => {
      finePointer.removeEventListener('change', sync)
      reducedMotion.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('black-hole-cursor')
      return undefined
    }

    document.documentElement.classList.add('black-hole-cursor')

    const isInteractive = (el) => {
      if (!el || !(el instanceof Element)) return false
      return Boolean(
        el.closest('a, button, [role="button"], input, textarea, select, label, summary'),
      )
    }

    const onMove = (event) => {
      target.current.x = event.clientX
      target.current.y = event.clientY
      setVisible(true)
      setHovering(isInteractive(event.target))
    }

    const onLeave = () => setVisible(false)
    const onDown = () => setHovering(true)
    const onUp = (event) => setHovering(isInteractive(event.target))

    const tick = () => {
      // Soft follow so the singularity feels like it has mass
      pos.current.x += (target.current.x - pos.current.x) * 0.28
      pos.current.y += (target.current.y - pos.current.y) * 0.28
      const node = cursorRef.current
      if (node) {
        node.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('black-hole-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafRef.current)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      className={`black-hole ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''}`}
      aria-hidden="true"
    >
      <div className="black-hole__glow" />
      <div className="black-hole__disk black-hole__disk--outer" />
      <div className="black-hole__disk black-hole__disk--mid" />
      <div className="black-hole__disk black-hole__disk--inner" />
      <div className="black-hole__photon" />
      <div className="black-hole__core" />
      <div className="black-hole__lens" />
    </div>
  )
}
