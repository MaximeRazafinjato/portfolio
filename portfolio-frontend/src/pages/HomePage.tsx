import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SEO from '@/components/common/SEO'
import Contact from '@/components/features/Home/Contact'
import Intro from '@/components/features/Home/Intro'
import Journey from '@/components/features/Home/Journey'
import Projects from '@/components/features/Home/Projects'
import { LAND_PATH } from '@/constants/map-paths'
import '@/styles/home.css'

export default function HomePage() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <>
      <SEO url="/" />
      <svg className="map-definitions" aria-hidden="true">
        <defs>
          <path id="map-land" d={LAND_PATH} />
          <clipPath id="intro-wave">
            <path d="M0,0H390V225C330,290 270,292 200,262S60,215 0,268Z" />
          </clipPath>
          <clipPath id="map-wave" clipPathUnits="objectBoundingBox">
            <path d="M.21,0C.2,.16 0,.26 .005,.47C.01,.68 .17,.74 .11,1H1V0Z" />
          </clipPath>
          <clipPath id="map-wave-narrow" clipPathUnits="objectBoundingBox">
            <path d="M.1,0C.1,.15 0,.26 .005,.47C.01,.68 .17,.74 .11,1H1V0Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="hero">
        <Intro />
        <div className="hero-edge" aria-hidden="true" />
        <Journey />
      </div>
      <div className="details">
        <Projects />
        <Contact />
      </div>
    </>
  )
}
