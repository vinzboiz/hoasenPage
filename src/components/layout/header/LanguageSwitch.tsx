import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { setLocale } from '../../../store/slices/headerSlice'
import { SITE_HOME_EN, SITE_HOME_VI } from '../../../constants/headerMenu'

export function LanguageSwitch() {
  const dispatch = useAppDispatch()
  const locale = useAppSelector((s) => s.header.locale)

  return (
    <div className="vc-lang" role="group" aria-label="Ngôn ngữ">
      <a
        lang="vi"
        hrefLang="vi"
        href={SITE_HOME_VI}
        className={`vc-lang__btn${locale === 'vi' ? ' vc-lang__btn--active' : ''}`}
        aria-current={locale === 'vi' ? 'true' : undefined}
        onClick={(e) => {
          e.preventDefault()
          dispatch(setLocale('vi'))
        }}
      >
        VI
      </a>
      <a
        lang="en-GB"
        hrefLang="en-GB"
        href={SITE_HOME_EN}
        className={`vc-lang__btn${locale === 'en' ? ' vc-lang__btn--active' : ''}`}
        aria-current={locale === 'en' ? 'true' : undefined}
        onClick={(e) => {
          e.preventDefault()
          dispatch(setLocale('en'))
        }}
      >
        EN
      </a>
    </div>
  )
}
