import { useMemo, useState } from 'react'
import type { ProgramCategoryBlock } from '../../data/homeProgramsCategory'
import { homeProgramsCategoryData } from '../../data/homeProgramsCategory'
import './programsCategorySection.css'

function IconChevronLink() {
  return (
    <svg className="programs-category__link-icon" width={6} height={10} viewBox="0 0 6 10" aria-hidden>
      <path fill="currentColor" d="M0 0 6 5 0 10z" />
    </svg>
  )
}

function IconSearch() {
  return (
    <svg width={16} height={16} viewBox="0 0 14 14" aria-hidden>
      <path
        fill="currentColor"
        d="M13.829 13.004 9.848 9.023a5.54 5.54 0 0 0 1.235-3.481A5.542 5.542 0 0 0 5.542 0a5.542 5.542 0 0 0 0 11.083c1.318 0 2.529-.464 3.481-1.236l3.981 3.981a.83.83 0 1 0 1.175-1.175l-.35-.35zM5.542 9.917a4.375 4.375 0 1 1 0-8.75 4.375 4.375 0 0 1 0 8.75z"
      />
    </svg>
  )
}

function IconCtaArrow() {
  return (
    <svg width={9} height={14} viewBox="0 0 6 10" aria-hidden>
      <path fill="currentColor" d="M0 0 6 5 0 10z" />
    </svg>
  )
}

function filterBlocks(blocks: ProgramCategoryBlock[], q: string): ProgramCategoryBlock[] {
  const query = q.trim().toLowerCase()
  if (!query) return blocks
  return blocks
    .map((block) => ({
      ...block,
      links: block.links.filter(
        (l) =>
          l.label.toLowerCase().includes(query) ||
          block.heading.toLowerCase().includes(query),
      ),
    }))
    .filter((block) => block.links.length > 0)
}

function filterFaculty(
  links: { id: string; label: string; href: string }[],
  heading: string,
  q: string,
) {
  const query = q.trim().toLowerCase()
  if (!query) return links
  return links.filter(
    (l) =>
      l.label.toLowerCase().includes(query) ||
      heading.toLowerCase().includes(query),
  )
}

export function ProgramsSection() {
  const data = homeProgramsCategoryData
  const [search, setSearch] = useState('')

  const leftFiltered = useMemo(
    () => filterBlocks(data.leftColumn, search),
    [data.leftColumn, search],
  )
  const middleFiltered = useMemo(
    () => filterBlocks(data.middleColumn, search),
    [data.middleColumn, search],
  )
  const facultyFiltered = useMemo(
    () => filterFaculty(data.facultySidebar.links, data.facultySidebar.heading, search),
    [data.facultySidebar, search],
  )

  const titleParts = data.sectionTitle.trim().split(/\s+/)
  const firstWord = titleParts[0] ?? ''
  const restTitle = titleParts.slice(1).join(' ')

  return (
    <section className="programs-category" id="dao-tao">
      <div className="programs-category__outer">
        <div className="programs-category__card">
          <div className="programs-category__head">
            <h2 className="programs-category__title">
              <span className="programs-category__title-mark">{firstWord}</span>
              {restTitle ? <span> {restTitle}</span> : null}
            </h2>
            <a
              className="programs-category__cta"
              href={data.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="programs-category__cta-text">{data.ctaLabel}</span>
              <span className="programs-category__cta-icon" aria-hidden>
                <IconCtaArrow />
              </span>
            </a>
          </div>

          <div className="programs-category__search-wrap">
            <label htmlFor="programs-category-search" className="programs-category__sr-label">
              Tìm ngành học
            </label>
            <input
              id="programs-category-search"
              type="search"
              className="programs-category__search-input"
              placeholder={data.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoComplete="off"
            />
            <span className="programs-category__search-icon" aria-hidden>
              <IconSearch />
            </span>
          </div>

          <div className="programs-category__main">
            <div className="programs-category__cols">
              <div className="programs-category__scroll-wrap">
                <div className="programs-category__scroll" tabIndex={0}>
                  {leftFiltered.length === 0 ? (
                    <p className="programs-category__empty">Không có kết quả phù hợp.</p>
                  ) : (
                    leftFiltered.map((block) => (
                      <div key={block.id} className="programs-category__block">
                        <h3 className="programs-category__block-title">{block.heading}</h3>
                        <ul className="programs-category__link-list">
                          {block.links.map((link) => (
                            <li key={link.id}>
                              <a
                                className="programs-category__link"
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <IconChevronLink />
                                <span>{link.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="programs-category__scroll-wrap">
                <div className="programs-category__scroll" tabIndex={0}>
                  {middleFiltered.length === 0 ? (
                    <p className="programs-category__empty">Không có kết quả phù hợp.</p>
                  ) : (
                    middleFiltered.map((block) => (
                      <div key={block.id} className="programs-category__block">
                        <h3 className="programs-category__block-title">{block.heading}</h3>
                        <ul className="programs-category__link-list">
                          {block.links.map((link) => (
                            <li key={link.id}>
                              <a
                                className="programs-category__link"
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <IconChevronLink />
                                <span>{link.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <aside className="programs-category__sidebar">
              <div className="programs-category__sidebar-inner">
                <h3 className="programs-category__sidebar-title">{data.facultySidebar.heading}</h3>
                <div className="programs-category__scroll programs-category__scroll--sidebar" tabIndex={0}>
                  {facultyFiltered.length === 0 ? (
                    <p className="programs-category__empty programs-category__empty--light">
                      Không có kết quả phù hợp.
                    </p>
                  ) : (
                    <ul className="programs-category__link-list programs-category__link-list--sidebar">
                      {facultyFiltered.map((link) => (
                        <li key={link.id}>
                          <a
                            className="programs-category__link programs-category__link--sidebar"
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <IconChevronLink />
                            <span>{link.label}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
