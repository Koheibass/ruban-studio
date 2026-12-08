import '@/styles/globals.css'
import '@/styles/another.css'
import { Seo } from '@/components/Seo'


export default function App({ Component, pageProps }) {
  return (
    <>
      {/* 既定のタイトル・説明文。各ページの <Seo> で上書きされる */}
      <Seo />
      <Component {...pageProps} />
    </>
  )
}
