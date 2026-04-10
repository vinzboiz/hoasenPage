import { useAppDispatch } from '../../../store/hooks'
import { toggleSearchOverlay } from '../../../store/slices/headerSlice'
import { IconSearch } from './icons'

export function SearchTrigger() {
  const dispatch = useAppDispatch()

  return (
    <button
      type="button"
      className="vc-search-trigger"
      aria-label="Mở tìm kiếm"
      onClick={() => dispatch(toggleSearchOverlay())}
    >
      <IconSearch className="vc-search-trigger__icon" />
    </button>
  )
}
