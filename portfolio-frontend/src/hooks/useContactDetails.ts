import { personalInfo, socialLinks } from '@/constants/personal-info'
import { usePersonalInfoQuery, useSocialLinksQuery } from '@/domains/profile'

export function useContactDetails() {
  const { data: apiPersonalInfo } = usePersonalInfoQuery()
  const { data: apiSocialLinks } = useSocialLinksQuery()

  const email = apiPersonalInfo?.email || personalInfo.email
  const phone = apiPersonalInfo ? apiPersonalInfo.phone : personalInfo.phone

  return {
    name: apiPersonalInfo?.name || personalInfo.name,
    email,
    emailHref: `mailto:${email}`,
    phone,
    phoneHref: phone ? `tel:${phone.replace(/\s/g, '')}` : undefined,
    cvUrl: apiPersonalInfo?.cvUrl || personalInfo.cvUrl,
    links: apiSocialLinks?.length ? apiSocialLinks : socialLinks,
  }
}
