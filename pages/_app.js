import '@/styles/globals.css'
import Providers from '@/components/ThemeProvider'

export default function App({ Component, pageProps }) {
  return (
    <Providers>
      <title>
        NEWS APP
      </title>
      <Component {...pageProps} />
    </Providers>
  )
}
