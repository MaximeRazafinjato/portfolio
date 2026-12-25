import { Outlet, useLocation } from 'react-router-dom'
import ScrollToTop from '@/components/common/ScrollToTop'
import SkipLink from '@/components/common/SkipLink'
import SiteNav from '../SiteNav'
import TabBar from '../TabBar'
import '@/styles/site.css'

export default function MainLayout() {
  const { pathname } = useLocation()
  const isHomePage = pathname === '/'

  return (
    <div className="site">
      <SkipLink />
      <ScrollToTop />
      <SiteNav isHomePage={isHomePage} />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <TabBar isHomePage={isHomePage} />
    </div>
  )
}
