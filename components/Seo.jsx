import Head from 'next/head'

const SITE_NAME = 'ピアノスタジオ リュバン'
const SITE_URL = 'https://pianostudio-ruban.com'
const DEFAULT_TITLE = '【東京都】ピアノスタジオ リュバン【練馬区平和台】'
const DEFAULT_DESCRIPTION =
  '東京メトロ有楽町線・副都心線 平和台駅から徒歩5分。2024年に全弦・全ハンマーを交換したYAMAHA C3Bを置いた、よく響くヨーロッパ調のピアノスタジオです。練習、レッスン、撮影、配信に。Web予約・無人でご利用いただけます。'

// ページごとのタイトルと説明文。_app で既定値を出し、各ページで上書きする（key が同じものは後勝ち）
export const Seo = ({ title, description = DEFAULT_DESCRIPTION, path = '/', noindex = false }) => {
  const fullTitle = title ? `${title}｜${SITE_NAME}【練馬区平和台】` : DEFAULT_TITLE
  const url = `${SITE_URL}${path}`
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta key="description" name="description" content={description} />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={url} />
      <link key="canonical" rel="canonical" href={url} />
      {noindex && <meta key="robots" name="robots" content="noindex" />}
    </Head>
  )
}
