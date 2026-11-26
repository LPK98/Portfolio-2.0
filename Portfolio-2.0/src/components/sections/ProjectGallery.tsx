import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import type { GalleryItem } from '../../data/projects'

interface ProjectGalleryProps {
  title: string
  items: GalleryItem[]
  onClose: () => void
}

function describe(items: GalleryItem[]) {
  const videos = items.filter((item) => item.kind === 'video').length
  const images = items.length - videos
  const part = (n: number, one: string, many: string) => (n ? `${n} ${n === 1 ? one : many}` : '')
  return [part(videos, 'demo video', 'demo videos'), part(images, 'screen', 'screens')].filter(Boolean).join(' and ')
}

/**
 * Full-screen viewer for a project's screenshots and demo videos, built on the
 * native <dialog> element (focus trapping and Escape-to-close come for free).
 * It's only mounted while open, so no media downloads until a visitor asks.
 */
export function ProjectGallery({ title, items, onClose }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [index, setIndex] = useState(0)
  const current = items[index]
  const count = items.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Unmounting removes the dialog; calling close() here would fire onClose again.
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [index])

  const go = (step: number) => setIndex((i) => (i + step + count) % count)
  const close = () => dialogRef.current?.close()

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    // Leave arrow keys to the video player (seeking) when it has focus.
    if (e.target instanceof HTMLVideoElement) return
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  // A click that lands on the <dialog> itself (not its content) is on the backdrop.
  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="gallery-title"
      onClose={onClose}
      onClick={onBackdropClick}
      onKeyDown={onKeyDown}
      className="m-auto w-[min(72rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border border-lilac/20 bg-ink-2 p-0 text-white shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9),0_0_60px_-30px_rgb(168_85_247/0.6)] animate-[dialog-in_0.4s_var(--ease-out-expo)] backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[calc(100svh-1.5rem)] flex-col">
        <header className="flex items-center gap-4 border-b border-white/[0.06] px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <h2 id="gallery-title" className="font-display text-xl font-bold tracking-tight [font-stretch:90%] sm:text-2xl">
              {title}
            </h2>
            <p className="text-sm text-mist">{describe(items)}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-lilac/20 text-white transition-colors hover:border-lilac/50 hover:bg-violet/10"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-3 sm:gap-5 sm:p-6">
          <figure>
            {/* Media is pinned to the frame (absolute inset-0) so object-contain always fits the
                whole thing: tall screenshots and square or portrait videos letterbox instead of cropping. */}
            <div className="relative aspect-video max-h-[62svh] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-ink">
              {current.kind === 'video' ? (
                // key forces a fresh player per video so switching never keeps the old one playing.
                <video
                  key={current.src}
                  src={current.src}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 h-full w-full object-contain"
                />
              ) : (
                <img
                  key={current.src}
                  src={current.src}
                  alt={`${title}: ${current.title}`}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              )}

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous"
                    className="glass glass-blur absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white transition-colors hover:border-lilac/50 sm:left-3 sm:size-11"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next"
                    className="glass glass-blur absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white transition-colors hover:border-lilac/50 sm:right-3 sm:size-11"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-semibold">{current.title}</span>
              {count > 1 && (
                <span className="text-sm tabular-nums text-mist">
                  {index + 1} / {count}
                </span>
              )}
            </figcaption>
          </figure>

          {/* A single item needs no picker. */}
          {count > 1 && (
            <ul className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2" aria-label={`${title} media`}>
              {items.map((item, i) => {
                const selected = i === index
                return (
                  <li key={item.src} className="shrink-0">
                    <button
                      ref={(el) => {
                        thumbRefs.current[i] = el
                      }}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show ${item.title}`}
                      aria-current={selected || undefined}
                      className={`relative block aspect-video w-32 overflow-hidden rounded-xl border bg-ink transition-[border-color,opacity,box-shadow] duration-300 sm:w-40 ${
                        selected
                          ? 'border-lilac shadow-[0_0_20px_-4px_rgb(168_85_247/0.8)]'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {item.kind === 'video' ? (
                        <>
                          {/* Metadata only: shows the first frame without downloading the whole clip. */}
                          <video
                            src={`${item.src}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            tabIndex={-1}
                            aria-hidden="true"
                            className="pointer-events-none h-full w-full object-cover"
                          />
                          <span className="absolute left-1/2 top-[40%] grid size-8 -translate-1/2 place-items-center rounded-full bg-violet/80 shadow-[0_0_14px_rgb(168_85_247/0.8)]">
                            <Play aria-hidden="true" className="ml-0.5 size-3.5 fill-white text-white" />
                          </span>
                        </>
                      ) : (
                        <img src={item.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                      )}
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 to-transparent px-2 pb-1.5 pt-5 text-left text-[0.7rem] font-semibold leading-tight">
                        {item.title}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  )
}
