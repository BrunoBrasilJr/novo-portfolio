import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY

      setScrolled(currentY > 40)
      setHidden(currentY > lastY && currentY > 80)
      setLastY(currentY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastY])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''} ${hidden ? styles.hidden : ''}`}>
      <a href="#home" className={styles.logo}>
        BB<span className={styles.logoDot}>.</span>
      </a>

      <ul className={styles.links}>
        <li><a href="#sobre" className={styles.link}>Sobre</a></li>
        <li><a href="#projetos" className={styles.link}>Projetos</a></li>
        <li><a href="#formacao" className={styles.link}>Formação</a></li>
        <li>
          <a href="#contato" className={styles.linkCta}>Contato</a>
        </li>
      </ul>
    </nav>
  )
}