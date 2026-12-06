'use client'

import type { ComponentProps } from 'react'

const WHATSAPP_WEB_URL = 'https://web.whatsapp.com/send?phone=905078334417'

/**
 * Makale içi WhatsApp bağlantısı (kalıcı kural 2.5).
 * Metinde wa.me adresi kalır; bilgisayarda WhatsApp Web sohbeti yeni sekmede,
 * telefonda wa.me üzerinden WhatsApp uygulaması açılır.
 */
export function WhatsAppContentLink({ children, href, ...props }: ComponentProps<'a'>) {
  return (
    <a
      className="text-primary hover:underline"
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
        if (isMobile) return
        event.preventDefault()
        window.open(WHATSAPP_WEB_URL, '_blank', 'noopener,noreferrer')
      }}
    >
      {children}
    </a>
  )
}
