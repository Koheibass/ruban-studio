// キャンセル規定。料金・利用案内・特定商取引法の各ページで共通
const ROWS = [
  ['利用日の7日前まで', '決済手数料3.6%のみ'],
  ['利用日の2〜6日前', 'ご利用料金の50%'],
  ['利用日の前日・当日', 'ご利用料金の100%'],
]

// 表のように左揃えで、ブロック全体はページの中央（center=false なら左寄せ）に置く
export const CancelPolicy = ({ className = '', center = true }) => (
  <div className={`${center ? 'mx-auto' : ''} w-fit grid grid-cols-[auto_auto] gap-x-[1.5em] text-left ${className}`}>
    {ROWS.map(([when, fee]) => (
      <div key={when} className="contents">
        <span className="whitespace-nowrap">{when}</span>
        <span className="whitespace-nowrap">{fee}</span>
      </div>
    ))}
  </div>
)
