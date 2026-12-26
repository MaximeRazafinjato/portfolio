import { useTranslation } from 'react-i18next'
import SEO from '@/components/common/SEO'
import About from '@/components/features/Services/About'
import Automation from '@/components/features/Services/Automation'
import ServicesContact from '@/components/features/Services/ServicesContact'
import ServicesHero from '@/components/features/Services/ServicesHero'
import Training from '@/components/features/Services/Training'
import { useScrollToHash } from '@/hooks/useScrollToHash'
import '@/styles/services.css'

export default function ServicesPage() {
  const { t } = useTranslation()
  useScrollToHash()

  return (
    <div className="services">
      <SEO title={t('services.seoTitle')} description={t('services.seoDescription')} url="/services" noIndex />
      <ServicesHero />
      <Training />
      <Automation />
      <div className="services-closing">
        <About />
        <ServicesContact />
      </div>
    </div>
  )
}
