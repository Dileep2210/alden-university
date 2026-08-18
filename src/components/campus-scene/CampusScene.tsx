import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Building from './Building'
import Tree from './Tree'
import Student from './Student'
import { CapIcon, BookIcon } from './CapIcon'
import './CampusScene.css'

/**
 * The site's signature animated moment: an illustrated campus quad with a
 * clocktower hall, students crossing the walkway, drifting caps and books,
 * and mouse-reactive parallax across the sky/tree/foreground layers — all
 * hand-drawn SVG, no external assets required.
 */
export default function CampusScene() {
  const skyRef = useRef<SVGSVGElement>(null)
  const treesRef = useRef<HTMLDivElement>(null)
  const foregroundRef = useRef<HTMLDivElement>(null)
  const student1Ref = useRef<HTMLDivElement>(null)
  const student2Ref = useRef<HTMLDivElement>(null)
  const student3Ref = useRef<HTMLDivElement>(null)
  const cap1Ref = useRef<HTMLDivElement>(null)
  const cap2Ref = useRef<HTMLDivElement>(null)
  const book1Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const walk = (el: HTMLElement | null, duration: number, delay: number, reverse = false) => {
        if (!el) return
        gsap.fromTo(
          el,
          { left: reverse ? '115%' : '-10%' },
          { left: reverse ? '-10%' : '115%', duration, delay, ease: 'none', repeat: -1 },
        )
        if (reverse) el.style.transform = 'scaleX(-1)'
        const svg = el.querySelector('svg')
        if (svg) gsap.to(svg, { y: -3, duration: 0.45, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      }
      walk(student1Ref.current, 14, 0)
      walk(student2Ref.current, 18, 3, true)
      walk(student3Ref.current, 22, 8)

      const float = (el: HTMLElement | null, duration: number, delay: number) => {
        if (!el) return
        gsap.fromTo(
          el,
          { left: '-8%', top: '70%', rotate: -8 },
          { left: '108%', top: '5%', rotate: 12, duration, delay, ease: 'none', repeat: -1 },
        )
      }
      float(cap1Ref.current, 16, 0)
      float(cap2Ref.current, 21, 6)
      float(book1Ref.current, 19, 3)
    })
    return () => ctx.revert()
  }, [])

  // Mouse-reactive parallax across sky, trees, and foreground depth layers.
  useEffect(() => {
    const mouse = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('mousemove', onMove)

    let raf = 0
    const tick = () => {
      current.x += (mouse.x - current.x) * 0.06
      current.y += (mouse.y - current.y) * 0.06

      if (skyRef.current) {
        skyRef.current.style.transform = `translate(${current.x * -8}px, ${current.y * -4}px) scale(1.02)`
      }
      if (treesRef.current) {
        treesRef.current.style.transform = `translate(${current.x * 16}px, 0)`
      }
      if (foregroundRef.current) {
        foregroundRef.current.style.transform = `translate(${current.x * -20}px, 0)`
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="campus-scene" aria-hidden="true">
      <svg className="campus-sky" ref={skyRef} viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="campusSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f1e3d" />
            <stop offset="55%" stopColor="#3a5480" />
            <stop offset="85%" stopColor="#e8c988" />
            <stop offset="100%" stopColor="#f6ecd8" />
          </linearGradient>
          <radialGradient id="campusSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#fff3d6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="700" fill="url(#campusSkyGrad)" />
        <circle cx="1260" cy="360" r="200" fill="url(#campusSunGlow)" />

        <path d="M0 470 Q220 420 460 460 T950 440 T1600 470 V700 H0 Z" fill="#2c4a6b" opacity="0.55" />
      </svg>

      <div className="campus-trees" ref={treesRef}>
        <Tree className="c-tree c-tree-1" canopy="#3f6b4a" />
        <Tree className="c-tree c-tree-2" canopy="#4f7d57" />
        <Tree className="c-tree c-tree-3" canopy="#c98a3f" />
        <Tree className="c-tree c-tree-4" canopy="#3f6b4a" />
      </div>

      <div className="campus-building">
        <Building />
      </div>

      <div className="campus-plaza" />

      <div className="campus-foreground" ref={foregroundRef}>
        <div className="campus-walker campus-walker-1" ref={student1Ref}>
          <Student color="#16294f" />
        </div>
        <div className="campus-walker campus-walker-2" ref={student2Ref}>
          <Student color="#7a2e2e" />
        </div>
        <div className="campus-walker campus-walker-3" ref={student3Ref}>
          <Student color="#334066" />
        </div>
      </div>

      <div className="campus-float campus-float-cap1" ref={cap1Ref}>
        <CapIcon />
      </div>
      <div className="campus-float campus-float-cap2" ref={cap2Ref}>
        <CapIcon color="#7a2e2e" />
      </div>
      <div className="campus-float campus-float-book1" ref={book1Ref}>
        <BookIcon />
      </div>
    </div>
  )
}
