import Link from 'next/link'

export const LINE_URL = 'https://lin.ee/beElP5n'
const RESERVE_URL = 'https://web.star7.jp/mypage/mobile_info.php?p=d09908f508'

const btn =
  'inline-flex items-center justify-center rounded-full font-bold tracking-[2px] text-white whitespace-nowrap min-w-[260px] lg:min-w-[320px] px-8 py-3 text-[15px] lg:px-12 lg:py-4 lg:text-[22px]'

// 予約ボタンと公式LINEへの導線（PCでボタンを押すと、LINEの友だち追加ページにQRコードが出る）
export const LineCta = ({ showReserve = false, className = '' }) => (
  <div className={`flex flex-col items-center gap-4 lg:gap-6 ${className}`}>
    <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-6">
      {showReserve && (
        <Link href={RESERVE_URL} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#BDA06A]`}>
          空き状況確認・ご予約
        </Link>
      )}
      <Link href={LINE_URL} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#06C755]`}>
        公式LINE 友だち追加
      </Link>
    </div>
    <p className="text-[12px] tracking-[2px] leading-[22px] text-center lg:text-[18px] lg:leading-[32px]">
      ご予約の変更やお問い合わせは、<br className="lg:hidden" />公式LINEからも受け付けています。
    </p>
  </div>
)
