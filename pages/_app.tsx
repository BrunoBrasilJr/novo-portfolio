import type { AppProps } from 'next/app'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import Cursor from '@/components/Cursor'
import InteractiveBackground from '@/components/InteractiveBackground'
import '../styles/globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono-jetbrains',
  display: 'swap',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
      style={{ 
        fontFamily: jakarta.style.fontFamily,
        backgroundColor: 'var(--bg-primary)',
        minHeight: '100vh',
        position: 'relative'
      }}
    >
      {/* Fundo Interativo */}
      <InteractiveBackground />
      
      {/* Rastro do Mouse */}
      <Cursor />
      
      {/* Conteúdo (zIndex 2 garante que fica acima dos símbolos) */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Component {...pageProps} />
      </main>
    </div>
  )
}