"use client"

import { useState } from "react"
import Image from "next/image"
import type { Accent } from "@/lib/colors"
import { ImageLightbox } from "./ImageLightbox"

type LightboxImageProps = {
    src: string
    alt: string
    images: string[]
    index: number
    projectTitle: string
    accent: Accent
    sizes: string
    preload?: boolean
}

export function LightboxImage({
    src,
    alt,
    images,
    index,
    projectTitle,
    accent,
    sizes,
    preload = false,
}: LightboxImageProps) {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`Open ${alt} in full size`}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden text-left"
            >
                <Image
                    src={src}
                    alt={alt}
                    fill
                    preload={preload}
                    sizes={sizes}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="pointer-events-none absolute right-2 bottom-2 border border-white/20 bg-black/70 px-1.5 py-0.5 text-[10px] text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                    [ expand ]
                </span>
            </button>

            {open ? (
                <ImageLightbox
                    images={images}
                    initialIndex={index}
                    projectTitle={projectTitle}
                    accent={accent}
                    onClose={() => setOpen(false)}
                />
            ) : null}
        </>
    )
}
