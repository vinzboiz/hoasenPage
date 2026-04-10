import { useLayoutEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { toggleMobileMenu } from '../../../store/slices/headerSlice'

export function NavToggleButton() {
  const open = useAppSelector((s) => s.header.mobileMenuOpen)
  const dispatch = useAppDispatch()
  const ref = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    ref.current?.setAttribute('aria-expanded', open ? 'true' : 'false')
  }, [open])

  return (
    <button
      ref={ref}
      type="button"
      className="vc-nav-toggle"
      aria-label={open ? 'Đóng menu' : 'Mở menu'}
      onClick={() => dispatch(toggleMobileMenu())}
    >
      <span />
      <span />
      <span />
    </button>
  )
}
