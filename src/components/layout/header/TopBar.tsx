import { Container } from '../../common/Container'
import { STUDENT_PORTAL_HREF } from '../../../constants/headerMenu'
import { LanguageSwitch } from './LanguageSwitch'
import { SearchTrigger } from './SearchTrigger'

export function TopBar() {
  return (
    <div className="vc-top">
      <Container className="vc-top__container">
        <div className="vc-top__row">
          <div className="vc-top__note">Đại học Hoa Sen</div>
          <div className="vc-top__actions">
            <nav className="vc-top__nav" aria-label="Liên kết nhanh">
              <a href={STUDENT_PORTAL_HREF} className="vc-top__link" target="_blank" rel="noreferrer">
                Cổng thông tin sinh viên
              </a>
            </nav>
            <LanguageSwitch />
            <SearchTrigger />
          </div>
        </div>
      </Container>
    </div>
  )
}
