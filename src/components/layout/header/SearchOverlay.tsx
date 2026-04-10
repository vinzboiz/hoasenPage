import { useEffect, useId, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { setSearchOverlayOpen } from '../../../store/slices/headerSlice'

export function SearchOverlay() {
  const open = useAppSelector((s) => s.header.searchOverlayOpen)
  const dispatch = useAppDispatch()
  const titleId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') dispatch(setSearchOverlayOpen(false))
    }
    window.addEventListener('keydown', onKey)
    inputRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dispatch])

  if (!open) return null

  return (
    <div
      className="vc-search-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="vc-search-overlay__backdrop"
        aria-label="Đóng"
        onClick={() => dispatch(setSearchOverlayOpen(false))}
      />
      <div className="vc-search-overlay__panel">
        <h2 id={titleId} className="vc-search-overlay__title">
          Tìm kiếm
        </h2>
        <form
          className="vc-search-overlay__form"
          onSubmit={(e) => {
            e.preventDefault()
            dispatch(setSearchOverlayOpen(false))
          }}
        >
          <input ref={inputRef} type="search" name="q" placeholder="Nhập từ khóa…" autoComplete="off" />
          <button type="submit" className="vc-search-overlay__submit">
            Tìm
          </button>
        </form>
        <button
          type="button"
          className="vc-search-overlay__close"
          onClick={() => dispatch(setSearchOverlayOpen(false))}
        >
          Đóng
        </button>
      </div>
    </div>
  )
}
