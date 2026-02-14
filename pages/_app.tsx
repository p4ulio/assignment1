import type { AppProps } from 'next/app'
import Link from 'next/link'
import '../styles/globals.css'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <nav>
        <Link href="/">home</Link>
        <Link href="/page1">page 1</Link>
        <Link href="/page2">page 2</Link>
      </nav>

      <Component {...pageProps} />
    </>
  )
}