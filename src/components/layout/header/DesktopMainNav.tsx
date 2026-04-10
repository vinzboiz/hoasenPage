import { useCallback, useLayoutEffect, useRef } from 'react'
import {
  type MainMenuEntry,
  mainDesktopMenu,
} from '../../../constants/headerMenu'
import { closeAllMenus, setOpenDesktopMenuId } from '../../../store/slices/headerSlice'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { useClickOutside } from '../../../hooks/useClickOutside'
import { IconArrowDown } from './icons'
import { NavMegaPanel } from './NavMegaPanel'

let leaveTimer: ReturnType<typeof setTimeout> | undefined

function clearLeaveTimer() {
  if (leaveTimer !== undefined) {
    window.clearTimeout(leaveTimer)
    leaveTimer = undefined
  }
}

function DesktopNavItem({ entry }: { entry: MainMenuEntry }) {
  const dispatch = useAppDispatch()
  const openId = useAppSelector((s) => s.header.openDesktopMenuId)
  const open = openId === entry.id
  const triggerRef = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    if (entry.kind === 'link') return
    triggerRef.current?.setAttribute('aria-expanded', open ? 'true' : 'false')
  }, [open, entry.kind, entry.id])

  if (entry.kind === 'link') {
    return (
      <li
        className="vc-desktop-nav__item"
        onMouseEnter={() => {
          clearLeaveTimer()
          dispatch(setOpenDesktopMenuId(null))
        }}
      >
        <a
          className="vc-desktop-nav__link"
          href={entry.href}
          target={entry.external ? '_blank' : undefined}
          rel={entry.external ? 'noreferrer' : undefined}
          onClick={() => dispatch(closeAllMenus())}
        >
          {entry.label}
        </a>
      </li>
    )
  }

  if (entry.kind === 'dropdown') {
    return (
      <li
        className={`vc-desktop-nav__item vc-desktop-nav__item--parent${open ? ' is-open' : ''}`}
        onMouseEnter={() => {
          clearLeaveTimer()
          dispatch(setOpenDesktopMenuId(entry.id))
        }}
        onMouseLeave={() => {
          leaveTimer = window.setTimeout(() => dispatch(setOpenDesktopMenuId(null)), 220)
        }}
      >
        <a ref={triggerRef} className="vc-desktop-nav__trigger" href={entry.href}>
          {entry.label}
          <IconArrowDown className="vc-desktop-nav__chevron" />
        </a>
        {open ? (
          <div className="vc-dropdown">
            <ul>
              {entry.items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    onClick={() => dispatch(closeAllMenus())}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </li>
    )
  }

  /* mega */
  return (
    <li
      className={`vc-desktop-nav__item vc-desktop-nav__item--parent vc-desktop-nav__item--mega${open ? ' is-open' : ''}`}
      onMouseEnter={() => {
        clearLeaveTimer()
        dispatch(setOpenDesktopMenuId(entry.id))
      }}
      onMouseLeave={() => {
        leaveTimer = window.setTimeout(() => dispatch(setOpenDesktopMenuId(null)), 220)
      }}
    >
      <a ref={triggerRef} className="vc-desktop-nav__trigger" href={entry.href}>
        {entry.label}
        <IconArrowDown className="vc-desktop-nav__chevron" />
      </a>
      {open ? <NavMegaPanel entry={entry} /> : null}
    </li>
  )
}

export function DesktopMainNav() {
  const dispatch = useAppDispatch()
  const openId = useAppSelector((s) => s.header.openDesktopMenuId)
  const navRef = useRef<HTMLUListElement>(null)

  const closeDesktopMenu = useCallback(() => {
    dispatch(setOpenDesktopMenuId(null))
  }, [dispatch])

  useClickOutside(navRef, closeDesktopMenu, openId !== null)

  return (
    <ul ref={navRef} className="vc-desktop-nav" id="menu-desktop-menu-vi">
      {mainDesktopMenu.map((entry) => (
        <DesktopNavItem key={entry.id} entry={entry} />
      ))}
    </ul>
  )
}
