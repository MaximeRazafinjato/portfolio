import { useTranslation } from 'react-i18next'
import { Mail, Phone } from 'lucide-react'
import { useContactDetails } from '@/hooks/useContactDetails'

export default function ServicesContact() {
  const { t } = useTranslation()
  const { email, emailHref, phone, phoneHref } = useContactDetails()

  return (
    <section className="services-section services-contact" aria-labelledby="services-contact-title">
      <svg className="services-shore" viewBox="0 0 90 600" preserveAspectRatio="none" aria-hidden="true">
        <path className="services-wave-edge" d="M40,0C95,110 80,215 42,325S0,515 46,600H90V0Z" />
        <path className="services-shore-ground" d="M54,0C109,110 94,215 56,325S14,515 60,600H90V0Z" />
      </svg>
      <h2 id="services-contact-title">{t('services.contact.title')}</h2>
      <p className="services-lead">{t('services.contact.text')}</p>
      <div className="services-actions">
        <a href={emailHref}>
          <Mail aria-hidden="true" />
          {email}
        </a>
        {phoneHref && (
          <a href={phoneHref}>
            <Phone aria-hidden="true" />
            {phone}
          </a>
        )}
      </div>
    </section>
  )
}
