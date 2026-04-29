import styles from './Education.module.css'

const education = [
  {
    degree: 'Análise e Desenvolvimento de Sistemas',
    institution: 'FATEC Itu',
    period: '2024 — 2026',
    status: 'Em curso',
  },
  {
    degree: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'ETEC Martinho Di Ciero',
    period: '2022 — 2024',
    status: 'Concluído',
  },
]

export default function Education() {
  return (
    <section id="formacao" className={styles.education}>
      <div className={styles.inner}>

        <div className={styles.left}>
          <span className={styles.sectionLabel}>03 — Formação</span>
          <h2 className={styles.heading}>
            Base sólida,<br />evolução contínua
          </h2>
        </div>

        <div className={styles.right}>
          {education.map((item, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.itemLeft}>
                <span className={styles.period}>{item.period}</span>
                <span className={`${styles.status} ${item.status === 'Em curso' ? styles.statusActive : styles.statusDone}`}>
                  {item.status}
                </span>
              </div>
              <div className={styles.itemRight}>
                <h3 className={styles.degree}>{item.degree}</h3>
                <p className={styles.institution}>{item.institution}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}