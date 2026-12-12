import type { ReactNode } from "react"
import type { Accent } from "@/lib/colors"

type TuiPanelProps = {
    id: string
    title?: string
    meta?: string
    accent: Accent
    children: ReactNode
    bodyClassName?: string
}

export function TuiPanel({ id, title, meta, accent, children, bodyClassName = "p-4 sm:p-5" }: TuiPanelProps) {
    return (
        <section
            aria-labelledby={title ? `${id}-title` : undefined}
            className={`relative flex h-full flex-col border bg-black/20 ${accent.border}`}
        >
            {title ? (
                <h2
                    id={`${id}-title`}
                    className="absolute -top-1.5 left-3 flex items-center gap-2 bg-background px-2 text-[10px] leading-none"
                >
                    <span className={`uppercase tracking-[0.25em] ${accent.text}`}>{title}</span>
                    {meta ? <span className="tracking-wide text-white/30">{meta}</span> : null}
                </h2>
            ) : null}
            <div className={`flex flex-1 flex-col ${bodyClassName}`}>{children}</div>
        </section>
    )
}
