import Head from 'next/head'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import styles from '@/styles/Home.module.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>Bruno Brasil — Desenvolvedor Full Stack Júnior</title>
        <meta
          name="description"
          content="Portfólio de Bruno Brasil — Desenvolvedor Full Stack Júnior com foco em Front-end, UX e Produtos Digitais. Sorocaba, SP."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Bruno Brasil — Desenvolvedor Full Stack Júnior" />
        <meta
          property="og:description"
          content="Interfaces com foco em usabilidade real. Front-end, UX e produto."
        />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className={styles.main}>
        <Hero />
        <About />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}