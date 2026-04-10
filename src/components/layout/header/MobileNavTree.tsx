import { useLayoutEffect, useRef, useState } from 'react'
import {
  type MainMenuEntry,
  mainDesktopMenu,
} from '../../../constants/headerMenu'
import { closeAllMenus } from '../../../store/slices/headerSlice'
import { useAppDispatch } from '../../../store/hooks'
import { IconArrowDown } from './icons'

function Chevron({ open }: { open: boolean }) {
  return (
    <span className={`vc-mobile-acc__chevron${open ? ' is-open' : ''}`} aria-hidden>
      <IconArrowDown />
    </span>
  )
}

function MobileNavItem({ entry }: { entry: MainMenuEntry }) {
  const dispatch = useAppDispatch()
  const [expanded, setExpanded] = useState(false)
  const accordionBtnRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (entry.kind === 'link') return
    accordionBtnRef.current?.setAttribute('aria-expanded', expanded ? 'true' : 'false')
  }, [expanded, entry.kind])

  if (entry.kind === 'link') {
    return (
      <li className="vc-mobile-nav__item">
        <a
          className="vc-mobile-nav__link"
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
      <li className="vc-mobile-nav__item vc-mobile-nav__item--accordion">
        <button
          ref={accordionBtnRef}
          type="button"
          className="vc-mobile-nav__accordion-btn"
          onClick={() => setExpanded((v) => !v)}
        >
          <span>{entry.label}</span>
          <Chevron open={expanded} />
        </button>
        {expanded ? (
          <ul className="vc-mobile-nav__sub">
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
        ) : null}
      </li>
    )
  }

  /* mega — gộp thành accordion theo cột */
  return (
    <li className="vc-mobile-nav__item vc-mobile-nav__item--accordion">
      <button
        ref={accordionBtnRef}
        type="button"
        className="vc-mobile-nav__accordion-btn"
        onClick={() => setExpanded((v) => !v)}
      >
        <span>{entry.label}</span>
        <Chevron open={expanded} />
      </button>
      {expanded ? (
        <div className="vc-mobile-nav__mega">
          {entry.columns.map((col) => (
            <div key={col.columnTitle} className="vc-mobile-nav__mega-col">
              <a
                href={col.columnTitleHref}
                className="vc-mobile-nav__mega-head"
                onClick={() => dispatch(closeAllMenus())}
              >
                {col.columnTitle}
              </a>
              {col.sections.map((sec) => (
                <div key={sec.title} className="vc-mobile-nav__mega-block">
                  <span className="vc-mobile-nav__mega-title">{sec.title}</span>
                  <ul>
                    {sec.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noreferrer' : undefined}
                          onClick={() => dispatch(closeAllMenus())}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </li>
  )
}

export function MobileNavTree() {
  return (
    <ul className="vc-mobile-nav">
      {mainDesktopMenu.map((entry) => (
        <MobileNavItem key={entry.id} entry={entry} />
      ))}
    </ul>
  )
}
