import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollToHash() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return

    const scrollToSection = () => document.getElementById(hash.slice(1))?.scrollIntoView()
    let isCurrent = true

    scrollToSection()
    document.fonts.ready.then(() => {
      if (isCurrent) scrollToSection()
    })

    return () => {
      isCurrent = false
    }
  }, [hash, key])
}
