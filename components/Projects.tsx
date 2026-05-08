import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    name: 'FitHub',
    subtitle: 'Plataforma de Gestão para Academias',
    stack: ['Next.js App Router', 'TypeScript', 'CSS Modules', 'Full Stack'],
    status: 'Concluído',
    problem:
      'Construir um sistema de gestão real com dois perfis distintos — admin e aluno — que nunca deveriam ver a mesma interface. Cada um com fluxos, permissões e contextos completamente diferentes.',
    decisions: [
      'Separação de perfis desde a arquitetura: rotas, layouts e componentes isolados por papel',
      'Regras de negócio centralizadas e desacopladas da camada de apresentação',
      'Design system próprio construído do zero: tokens de cor, espaçamento e tipografia consistentes',
      'Estrutura modular pensada para escalar sem reescrever — componentes com responsabilidade isolada',
    ],
    link: 'https://github.com/BrunoBrasilJr/fithub-update',
    linkLabel: 'Ver repositório',
  },
  {
    number: '02',
    name: 'Product Management System',
    subtitle: 'Sistema de Gestão de Produtos',
    stack: ['React.js', 'Redux Toolkit', 'Front-end'],
    status: 'Concluído',
    problem:
      'Gerenciar grandes volumes de dados de produto com usabilidade real — não só listar itens, mas deixar o usuário encontrar, filtrar, editar e exportar sem fricção.',
    decisions: [
      'CRUD completo com edição inline, exclusão com confirmação e persistência de dados',
      'Busca em tempo real + filtros por categoria + ordenação dinâmica combinados',
      'Dashboard com métricas: total de produtos, média de preço e produto mais caro',
      'Exportação para Excel (.xlsx) com formatação profissional via SheetJS',
      'Redux Toolkit para controle de estado global sem prop drilling',
    ],
    link: 'https://github.com/BrunoBrasilJr/product-management-system',
    linkLabel: 'Ver repositório',
  },
]

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>02 — Projetos</span>

          <h2 className={styles.heading}>
            Cases com decisões
            <br />
            reais de produto
          </h2>

          <p className={styles.subheading}>
            Não listo tecnologias. Mostro o problema, as decisões e o que aprendi construindo.
          </p>
        </div>

        <div className={styles.list}>
          {projects.map((project) => (
            <article key={project.number} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.cardNumber}>{project.number}</span>

                <span
                  className={`${styles.cardStatus} ${
                    project.status === 'Em desenvolvimento'
                      ? styles.statusActive
                      : styles.statusDone
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardLeft}>
                  <h3 className={styles.cardName}>{project.name}</h3>

                  <p className={styles.cardSubtitle}>
                    {project.subtitle}
                  </p>

                  <div className={styles.cardStack}>
                    {project.stack.map((s) => (
                      <span key={s} className={styles.stackTag}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.cardRight}>
                  <div className={styles.problemBlock}>
                    <span className={styles.blockLabel}>Problema</span>

                    <p className={styles.problemText}>
                      {project.problem}
                    </p>
                  </div>

                  <div className={styles.decisionsBlock}>
                    <span className={styles.blockLabel}>Decisões</span>

                    <ul className={styles.decisionsList}>
                      {project.decisions.map((d, i) => (
                        <li key={i} className={styles.decisionItem}>
                          <span className={styles.decisionMarker} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.cardFooter}>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardLink}
                      >
                        {project.linkLabel}
                        <span className={styles.linkArrow}>↗</span>
                      </a>
                    ) : (
                      <span className={styles.cardLinkDisabled}>
                        {project.linkLabel}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}