import { useEffect, useState } from 'react'

const READING_LINE_RATIO = 0.45
const BOTTOM_TOLERANCE = 4

function findActiveSection(sectionIds: string[]): string {
  const { scrollHeight } = document.documentElement
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - BOTTOM_TOLERANCE) {
    return sectionIds[sectionIds.length - 1]
  }

  const readingLine = window.innerHeight * READING_LINE_RATIO
  const passedSections = sectionIds.filter((sectionId) => {
    const element = document.getElementById(sectionId)
    return element && element.getBoundingClientRect().top <= readingLine
  })
  return passedSections[passedSections.length - 1] ?? sectionIds[0]
}

export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0])

  useEffect(() => {
    const handleScroll = () => setActiveSection(findActiveSection(sectionIds))

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds])

  return activeSection
}
