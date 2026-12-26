import type { ComponentProps } from 'react'

const { origin: SITE_ORIGIN } = window.location

function isExternalUrl(url: string) {
  if (!URL.canParse(url, SITE_ORIGIN)) return false
  const { protocol, origin } = new URL(url, SITE_ORIGIN)
  return /^https?:$/.test(protocol) && origin !== SITE_ORIGIN
}

export default function MarkdownLink({ href = '', className, id, title, children }: ComponentProps<'a'>) {
  const externalAttributes = isExternalUrl(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a href={href} className={className} id={id} title={title} {...externalAttributes}>
      {children}
    </a>
  )
}
