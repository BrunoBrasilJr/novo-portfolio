import type { AppProps } from 'next/app'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import '../styles/globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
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
      style={{ fontFamily: jakarta.style.fontFamily }}
    >
      <Component {...pageProps} />
    </div>
  )
}