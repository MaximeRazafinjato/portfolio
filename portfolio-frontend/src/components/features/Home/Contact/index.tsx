import { useTranslation } from 'react-i18next'
import { ChevronRight, Mail, Phone } from 'lucide-react'
import { SECTION_IDS } from '@/constants/navigation'
import { useContactDetails } from '@/hooks/useContactDetails'

export default function Contact() {
  const { t } = useTranslation()
  const { email, emailHref, phone, phoneHref, cvUrl, links } = useContactDetails()

  return (
    <section id={SECTION_IDS.contact} className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{t('contact.title')}</h2>
      <div className="contact-actions">
        <a href={emailHref}>
          <Mail aria-hidden="true" />
          {t('contact.write')}
        </a>
        {phoneHref && (
          <a href={phoneHref}>
            <Phone aria-hidden="true" />
            {t('contact.call')}
          </a>
        )}
      </div>
      <ul>
        <li className="max-lg:hidden">
          <a href={emailHref}>{email}</a>
        </li>
        {phoneHref && (
          <li className="max-lg:hidden">
            <a href={phoneHref}>{phone}</a>
          </li>
        )}
        {links.map(({ platform, url }) => (
          <li key={platform}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {platform}
              <ChevronRight aria-hidden="true" />
            </a>
          </li>
        ))}
        <li>
          <a href={cvUrl}>
            {t('contact.cv')}
            <ChevronRight aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  )
}
