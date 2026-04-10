import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { closeAllMenus } from '../../../store/slices/headerSlice'
import { MobileNavTree } from './MobileNavTree'

export function MobileMenuDrawer() {
  const open = useAppSelector((s) => s.header.mobileMenuOpen)
  const dispatch = useAppDispatch()

  if (!open) return null

  return (
    <div className="vc-mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
      <button
        type="button"
        className="vc-mobile-drawer__backdrop"
        aria-label="Đóng menu"
        onClick={() => dispatch(closeAllMenus())}
      />
      <div className="vc-mobile-drawer__panel">
        <div className="vc-mobile-drawer__head">
          <span className="vc-mobile-drawer__title">Menu</span>
          <button type="button" className="vc-mobile-drawer__close" onClick={() => dispatch(closeAllMenus())}>
            ×
          </button>
        </div>
        <div className="vc-mobile-drawer__body">
          <MobileNavTree />
        </div>
      </div>
    </div>
  )
}
