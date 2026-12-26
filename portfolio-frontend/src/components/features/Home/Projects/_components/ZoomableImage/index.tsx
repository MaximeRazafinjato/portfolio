import { useTranslation } from 'react-i18next'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

interface ZoomableImageProps {
  src: string
  name: string
}

export default function ZoomableImage({ src, name }: ZoomableImageProps) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogPrimitive.Trigger className="project-image" aria-label={t('projects.enlarge', { name })}>
        <img src={src} alt="" loading="lazy" />
      </DialogPrimitive.Trigger>
      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        className="inset-x-0 mx-auto w-fit translate-x-0 max-w-[calc(100%-2rem)] gap-0 border-0 bg-transparent p-0 shadow-none sm:max-w-[calc(100%-4rem)]"
      >
        <DialogTitle className="sr-only">{name}</DialogTitle>
        <DialogPrimitive.Close
          aria-label={t('projects.close')}
          className="mb-3 grid size-11 place-items-center justify-self-end rounded-full bg-white text-night hover:bg-sun focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-sun"
        >
          <X aria-hidden="true" />
        </DialogPrimitive.Close>
        <div className="overflow-auto rounded-xl">
          <img
            src={src}
            alt={t('projects.imageAlt', { name })}
            className="w-auto max-w-none max-sm:h-[70svh] sm:max-h-[calc(100svh-7rem)] sm:max-w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
