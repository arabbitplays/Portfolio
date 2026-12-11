"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import type { Accent } from "@/lib/colors"

type ImageLightboxProps = {
    images: string[]
    initialIndex: number
    projectTitle: string
    accent: Accent
    onClose: () => void
}

function fileName(path: string) {
    return path.split("/").filter(Boolean).pop() ?? path
}

function count(value: number) {
    return String(value).padStart(2, "0")
}

export function ImageLightbox({
    images,
    initialIndex,
    projectTitle,
    accent,
    onClose,
}: ImageLightboxProps) {
    const [index, setIndex] = useState(() => Math.min(Math.max(initialIndex, 0), images.length - 1))
    const closeButtonRef = useRef<HTMLButtonElement>(null)

    const goPrev = useCallback(() => {
        setIndex((current) => Math.max(0, current - 1))
    }, [])

    const goNext = useCallback(() => {
        setIndex((current) => Math.min(images.length - 1, current + 1))
    }, [images.length])

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose()
            if (event.key === "ArrowLeft") goPrev()
            if (event.key === "ArrowRight") goNext()
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        document.addEventListener("keydown", onKeyDown)
        closeButtonRef.current?.focus()

        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [goNext, goPrev, onClose])

    const currentImage = images[index]
    const hasPrevious = index > 0
    const hasNext = index < images.length - 1

    if (!currentImage) return null

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} image viewer`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <div className={`relative flex w-full max-w-6xl flex-col border bg-background pb-3 font-mono ${accent.border}`}>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-[11px]">
                    <div className="flex min-w-0 items-center gap-2">
                        <span className={accent.text} aria-hidden>▌</span>
                        <span className="truncate text-foreground">{fileName(currentImage)}</span>
                        <span className="shrink-0 tabular-nums text-white/30">
                            {count(index + 1)}/{count(images.length)}
                        </span>
                    </div>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        className="inline-flex h-5 shrink-0 items-center justify-center border border-white/15 bg-white/5 px-2 text-[10px] text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                    >
                        [ esc ]
                    </button>
                </div>

                <div className="relative h-[70vh] max-h-[calc(100vh-9rem)] w-full bg-black/40">
                    <Image
                        src={currentImage}
                        alt={`${projectTitle} image ${index + 1}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 90vw"
                        className="object-contain"
                    />

                    <button
                        type="button"
                        aria-label="Previous image"
                        disabled={!hasPrevious}
                        onClick={goPrev}
                        className="group absolute inset-y-0 left-0 z-10 flex w-1/3 cursor-w-resize items-center justify-start bg-gradient-to-r from-black/30 to-transparent px-4 text-left transition-colors hover:from-black/50 disabled:cursor-default disabled:bg-none"
                    >
                        {hasPrevious ? (
                            <span
                                aria-hidden
                                className={`border border-white/15 bg-black/60 px-2 py-1 text-sm opacity-0 transition-opacity ${accent.text} group-hover:opacity-100 group-focus-visible:opacity-100`}
                            >
                                ←
                            </span>
                        ) : null}
                    </button>

                    <button
                        type="button"
                        aria-label="Next image"
                        disabled={!hasNext}
                        onClick={goNext}
                        className="group absolute inset-y-0 right-0 z-10 flex w-1/3 cursor-e-resize items-center justify-end bg-gradient-to-l from-black/30 to-transparent px-4 text-right transition-colors hover:from-black/50 disabled:cursor-default disabled:bg-none"
                    >
                        {hasNext ? (
                            <span
                                aria-hidden
                                className={`border border-white/15 bg-black/60 px-2 py-1 text-sm opacity-0 transition-opacity ${accent.text} group-hover:opacity-100 group-focus-visible:opacity-100`}
                            >
                                →
                            </span>
                        ) : null}
                    </button>
                </div>
            </div>
        </div>
    )
}
