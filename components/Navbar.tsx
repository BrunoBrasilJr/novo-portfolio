import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#home" className={styles.logo}>
        BB<span className={styles.logoDot}>.</span>
      </a>

      <ul className={styles.links}>
        <li><a href="#sobre" className={styles.link}>Sobre</a></li>
        <li><a href="#projetos" className={styles.link}>Projetos</a></li>
        <li><a href="#formacao" className={styles.link}>Formação</a></li>
        <li>
          <a href="#contato" className={styles.linkCta}>
            Contato
          </a>
        </li>
      </ul>
    </nav>
  )
}