import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.left}>
          Bruno Brasil<span className={styles.dot}>.</span> — {year}
        </span>
        <span className={styles.right}>
          Feito com <span className={styles.highlight}>Next.js</span>
        </span>
      </div>
    </footer>
  )
}