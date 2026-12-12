import type { ReactNode } from "react"

export function TuiKey({ children }: { children: ReactNode }) {
    return (
        <kbd className="inline-flex h-5 min-w-5 items-center justify-center border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-foreground">
            {children}
        </kbd>
    )
}
