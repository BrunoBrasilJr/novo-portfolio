import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  const mouse = useRef({ x: -500, y: -500 })
  const pos = useRef({ x: -500, y: -500 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    window.addEventListener('mousemove', move)

    const lerp = (start: number, end: number, t: number) => {
      return start + (end - start) * t
    }

    const animate = () => {
      pos.current.x = lerp(pos.current.x, mouse.current.x, 0.12)
      pos.current.y = lerp(pos.current.y, mouse.current.y, 0.12)

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(calc(${pos.current.x}px - 50%), calc(${pos.current.y}px - 50%), 0)`
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [])

  return <div ref={cursorRef} className={styles.cursor} />
}