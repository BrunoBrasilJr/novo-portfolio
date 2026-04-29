import styles from './About.module.css'

const skills = [
  {
    label: 'Front-end',
    items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Angular', 'Bootstrap'],
  },
  {
    label: 'Back-end & Dados',
    items: ['APIs REST', 'Firebase', 'MySQL', 'Java / Spring Boot'],
  },
  {
    label: 'Ferramentas',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    label: 'Práticas',
    items: ['Componentização', 'Responsividade', 'UI/UX', 'Arquitetura de interfaces', 'Fluxo de navegação'],
  },
]

export default function About() {
  return (
    <section id="sobre" className={styles.about}>
      <div className={styles.inner}>

        <div className={styles.left}>
          <span className={styles.sectionLabel}>01 — Sobre</span>
          <h2 className={styles.heading}>
            Dev com cabeça<br />de produto
          </h2>
          <p className={styles.text}>
            Desenvolvo interfaces web com foco em usabilidade real — não apenas código
            funcional, mas experiências que fazem sentido para quem usa. Trabalho com
            React, JavaScript ES6+, consumo de APIs REST e integração com Firebase,
            priorizando componentização eficiente, hierarquia visual clara e fluidez
            de navegação.
          </p>
          <p className={styles.text}>
            Penso em produto antes de escrever a primeira linha de código: mapeio
            fluxos, antecipo fricções e tomo decisões de estrutura com intenção. Em
            evolução no back-end — regras de negócio, separação de responsabilidades
            e arquitetura de sistemas escaláveis.
          </p>
          <div className={styles.location}>
            <span className={styles.locationDot} />
            Sorocaba, SP — Brasil
          </div>
        </div>

        <div className={styles.right}>
          {skills.map((group) => (
            <div key={group.label} className={styles.skillGroup}>
              <span className={styles.skillLabel}>{group.label}</span>
              <div className={styles.skillItems}>
                {group.items.map((item) => (
                  <span key={item} className={styles.skillTag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}