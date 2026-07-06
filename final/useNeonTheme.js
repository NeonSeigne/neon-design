import { useCallback, useEffect, useState } from 'react'

export const NEON_THEME_STORAGE_KEY = 'neon-theme'

/** @typedef {'system' | 'light' | 'dark'} NeonThemePreference */
/** @typedef {'light' | 'dark'} NeonResolvedTheme */

function getSystemTheme() {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function readStoredPreference() {
  if (typeof window === 'undefined') return 'system'
  const stored = window.localStorage.getItem(NEON_THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  return 'system'
}

/** @param {NeonThemePreference} preference */
export function resolveNeonTheme(preference) {
  if (preference === 'light' || preference === 'dark') return preference
  return getSystemTheme()
}

/** @param {HTMLElement | null | undefined} root @param {NeonResolvedTheme} resolved */
export function applyNeonTheme(root, resolved) {
  if (!root) return
  root.dataset.theme = resolved
}

/**
 * Theme hook — system preference + manual override.
 * @param {React.RefObject<HTMLElement | null>} [rootRef] Optional ref to .neon-design-root
 */
export function useNeonTheme(rootRef) {
  const [theme, setThemeState] = useState(() => readStoredPreference())
  const [resolvedTheme, setResolvedTheme] = useState(() =>
    resolveNeonTheme(readStoredPreference())
  )

  const setTheme = useCallback(
    /** @param {NeonThemePreference} next */ (next) => {
      setThemeState(next)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(NEON_THEME_STORAGE_KEY, next)
      }
    },
    []
  )

  useEffect(() => {
    const resolved = resolveNeonTheme(theme)
    setResolvedTheme(resolved)

    const root =
      rootRef?.current ??
      (typeof document !== 'undefined'
        ? document.querySelector('.neon-design-root')
        : null)
    applyNeonTheme(root, resolved)
  }, [theme, rootRef])

  useEffect(() => {
    if (theme !== 'system') return undefined

    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => {
      const resolved = resolveNeonTheme('system')
      setResolvedTheme(resolved)
      const root =
        rootRef?.current ?? document.querySelector('.neon-design-root')
      applyNeonTheme(root, resolved)
    }

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme, rootRef])

  return { theme, resolvedTheme, setTheme }
}
