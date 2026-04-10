import type { MenuMega } from '../../../constants/headerMenu'
import { closeAllMenus } from '../../../store/slices/headerSlice'
import { useAppDispatch } from '../../../store/hooks'

type Props = {
  entry: MenuMega
}

export function NavMegaPanel({ entry }: Props) {
  const dispatch = useAppDispatch()

  function onNavigate() {
    dispatch(closeAllMenus())
  }

  return (
    <div className="vc-mega" role="region" aria-label={entry.label}>
      <div className="vc-mega__grid">
        {entry.columns.map((col) => (
          <div key={col.columnTitle} className="vc-mega__col">
            <a href={col.columnTitleHref} className="vc-mega__col-title" onClick={onNavigate}>
              {col.columnTitle}
            </a>
            {col.sections.map((sec) => (
              <div key={sec.title} className="vc-mega__block">
                <a href={sec.href} className="vc-mega__block-title" onClick={onNavigate}>
                  {sec.title}
                </a>
                <ul className="vc-mega__list">
                  {sec.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noreferrer' : undefined}
                        onClick={onNavigate}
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
    </div>
  )
}
