import Link from "next/link"
import { getAccentAt } from "@/lib/colors"
import { TuiKey } from "@/ui/TuiKey"
import { TuiPanel } from "@/ui/TuiPanel"

export default function ResumePage() {
    const accent = getAccentAt(0)

    return (
        <main className="min-h-screen bg-background px-4 py-6 font-mono text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 px-3 py-2 text-[11px]">
                    <div className="flex min-w-0 items-center gap-2">
                        <span className={`text-sm ${accent.text}`} aria-hidden>▌</span>
                        <span className="text-muted">~/</span>
                        <span className="truncate text-foreground">resume</span>
                        <span className={accent.text} aria-hidden>_</span>
                    </div>
                    <span className="text-muted">in progress</span>
                </div>

                <TuiPanel id="resume" title="resume" meta="~/resume" accent={accent}>
                    <div className="flex flex-col gap-3">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                            Resume
                        </h1>
                        <p className="max-w-2xl text-sm leading-relaxed text-muted">
                            This page is not built yet. Experience, education and skills will be
                            collected here.
                        </p>
                        <div className={`flex items-center gap-2 border border-dashed px-3 py-6 text-xs text-muted ${accent.border}`}>
                            <span className={accent.text} aria-hidden>{"//"}</span>
                            <span>check back later</span>
                        </div>
                    </div>
                </TuiPanel>

                <footer className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-muted">
                    <div className="flex flex-wrap items-center gap-4">
                        <Link href="/" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                            <TuiKey>←</TuiKey>
                            <span>home</span>
                        </Link>
                        <Link href="/projects" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                            <TuiKey>→</TuiKey>
                            <span>projects</span>
                        </Link>
                    </div>
                    <span className="text-white/30">resume / eof</span>
                </footer>
            </div>
        </main>
    )
}
