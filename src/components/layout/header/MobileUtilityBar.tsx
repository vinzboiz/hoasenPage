import { LanguageSwitch } from './LanguageSwitch'
import { SearchTrigger } from './SearchTrigger'

/** Thanh VI/EN + tìm kiếm khi top bar ẩn (< xl) */
export function MobileUtilityBar() {
  return (
    <div className="vc-mobile-utils">
      <LanguageSwitch />
      <SearchTrigger />
    </div>
  )
}
