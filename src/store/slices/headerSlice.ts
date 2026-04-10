import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type HeaderLocale = 'vi' | 'en'

export type HeaderState = {
  mobileMenuOpen: boolean
  openDesktopMenuId: string | null
  searchOverlayOpen: boolean
  locale: HeaderLocale
}

const initialState: HeaderState = {
  mobileMenuOpen: false,
  openDesktopMenuId: null,
  searchOverlayOpen: false,
  locale: 'vi',
}

const headerSlice = createSlice({
  name: 'header',
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload
    },
    setOpenDesktopMenuId(state, action: PayloadAction<string | null>) {
      state.openDesktopMenuId = action.payload
    },
    toggleDesktopMenu(state, action: PayloadAction<string>) {
      const id = action.payload
      state.openDesktopMenuId = state.openDesktopMenuId === id ? null : id
    },
    closeAllMenus(state) {
      state.mobileMenuOpen = false
      state.openDesktopMenuId = null
    },
    toggleSearchOverlay(state) {
      state.searchOverlayOpen = !state.searchOverlayOpen
    },
    setSearchOverlayOpen(state, action: PayloadAction<boolean>) {
      state.searchOverlayOpen = action.payload
    },
    setLocale(state, action: PayloadAction<HeaderLocale>) {
      state.locale = action.payload
    },
  },
})

export const {
  toggleMobileMenu,
  setMobileMenuOpen,
  setOpenDesktopMenuId,
  toggleDesktopMenu,
  closeAllMenus,
  toggleSearchOverlay,
  setSearchOverlayOpen,
  setLocale,
} = headerSlice.actions

export default headerSlice.reducer
