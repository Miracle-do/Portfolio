import { useSyncExternalStore } from 'react'

/** true quand la requête média CSS correspond (ex. '(max-width: 639px)'). */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', notify)
      return () => m.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}
