import { useEffect, useState } from 'react'
import { Container } from '../../common/Container'
import { useAppSelector } from '../../../store/hooks'
import '../../../styles/header.css'
import { TopBar } from './TopBar'
import { HeaderBrand } from './HeaderBrand'
import { DesktopMainNav } from './DesktopMainNav'
import { NavToggleButton } from './NavToggleButton'
import { MobileMenuDrawer } from './MobileMenuDrawer'
import { MobileUtilityBar } from './MobileUtilityBar'
import { SearchOverlay } from './SearchOverlay'

export function Header() {
  const mobileMenuOpen = useAppSelector((s) => s.header.mobileMenuOpen)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`vc-header${scrolled ? ' vc-header--scrolled' : ''}`}
      id="jsHeader"
    >
      <TopBar />
      <div className="vc-header__main">
        <Container className="vc-header__container">
          <nav className="vc-header__nav" aria-label="Menu chính">
            <HeaderBrand useScrolledLogo={scrolled} />
            <NavToggleButton />
            <DesktopMainNav />
          </nav>
          <MobileUtilityBar />
        </Container>
      </div>
      <MobileMenuDrawer />
      <SearchOverlay />
    </header>
  )
}
