import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="home" className={`${styles.hero} ${visible ? styles.visible : ''}`}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Top Row - Badges com mais respiro inferior */}
          <div className={styles.leftTop}>
            <div className={styles.badge}>
              <div className={styles.availableDot}>
                <div className={styles.dotInner} />
                <div className={styles.dotPing} />
              </div>
              <span className={styles.statusText}>Disponível para oportunidades</span>
            </div>
          </div>

          <div className={styles.rightTop}>
            <div className={styles.badge}>
              <span className={styles.locationCity}>Sorocaba, SP</span>
              <span className={styles.locationDivider} />
              <span className={styles.locationCountry}>Brasil</span>
            </div>
          </div>

          {/* Main Content Area */}
          <div className={styles.left}>
            <h1 className={styles.name}>
              Bruno
              <br />
              Brasil<span className={styles.nameAccent}>.</span>
            </h1>
          </div>

          <div className={styles.right}>
            <div className={styles.contentWrapper}>
              <div className={styles.mainContent}>
                <div className={styles.headerBlock}>
                  <h2 className={styles.role}>Desenvolvedor Full Stack Júnior</h2>
                  <p className={styles.roleSub}>Especialista em Interfaces & Produtos Digitais</p>
                </div>

                <p className={styles.bio}>
                  Combinando rigor técnico e sensibilidade estética para criar produtos 
                  digitais que escalam. Penso na jornada do usuário antes da 
                  implementação, garantindo que cada pixel cumpra seu propósito.
                </p>

                <div className={styles.ctas}>
                  <a href="#projetos" className={styles.ctaPrimary}>
                    Explorar Projetos
                  </a>

                  <a
                    href="/Bruno Brasil - Desenvolvedor Front-end Júnior.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaSecondary}
                  >
                    <span className={styles.ctaSecondaryText}>Currículo</span>
                    <span className={styles.ctaIcon}>↗</span>
                  </a>
                </div>
              </div>

              <div className={styles.footerInfo}>
                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <span className={styles.statNumber}>03+</span>
                    <span className={styles.statLabel}>Projetos Reais</span>
                  </div>

                  <div className={styles.statDivider} />

                  <div className={styles.stat}>
                    <span className={styles.statNumber}>02+</span>
                    <span className={styles.statLabel}>Anos de Estudo</span>
                  </div>

                  <div className={styles.statDivider} />

                  <div className={styles.stat}>
                    <span className={styles.statNumber}>Full Stack</span>
                    <span className={styles.statLabel}>Foco Front-end</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}