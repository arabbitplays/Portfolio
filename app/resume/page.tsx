import Link from "next/link"
import { getAccentAt } from "@/lib/colors"
import { getResumeEntries } from "@/lib/resume"
import { TimelineOverlap } from "@/ui/TimelineOverlap"
import { TuiKey } from "@/ui/TuiKey"
import { TuiPanel } from "@/ui/TuiPanel"

function count(value: number) {
    return String(value).padStart(2, "0")
}

export default async function ResumePage() {
    const entries = await getResumeEntries()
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
                    <div className="flex items-center gap-3 text-muted">
                        <span><span className={accent.text}>{count(entries.length)}</span> entries</span>
                        <span className="text-white/15" aria-hidden>|</span>
                        <span>newest first</span>
                    </div>
                </div>

                <TuiPanel
                    id="resume"
                    title="resume"
                    meta="~/resume"
                    accent={accent}
                    bodyClassName="p-4 sm:p-5"
                >
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                Resume
                            </h1>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted">
                                Experience and education, newest first.
                            </p>
                        </div>
                        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted">
                            <span className={`h-1.5 w-1.5 ${accent.marker}`} aria-hidden />
                            {count(entries.length)} entries
                        </span>
                    </div>
                </TuiPanel>

                <TimelineOverlap className="relative flex flex-col">
                    <span
                        aria-hidden
                        className="absolute inset-y-0 left-3 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
                    />

                    {entries.map((entry, index) => {
                        const isLeft = index % 2 === 0
                        const entryAccent = getAccentAt(index)

                        return (
                            <li
                                key={`${entry.period}-${entry.title}`}
                                className="relative pl-9 pb-6 last:pb-0 md:grid md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:pl-0"
                            >
                                <span
                                    aria-hidden
                                    className={`absolute top-6 left-3 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border bg-background md:hidden ${entryAccent.border}`}
                                />
                                <span
                                    aria-hidden
                                    className="absolute top-6 left-3 h-px w-6 bg-white/10 md:hidden"
                                />

                                <article
                                    data-timeline-card
                                    className={`relative border bg-black/20 p-4 sm:p-5 ${entryAccent.border} ${isLeft ? "md:col-start-1 md:row-start-1" : "md:col-start-3 md:row-start-1"}`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className={`text-[10px] uppercase tracking-[0.2em] ${entryAccent.text}`}>
                                            {entry.period}
                                        </span>
                                        <span className="text-[10px] tabular-nums text-white/30">
                                            {count(index + 1)}
                                        </span>
                                    </div>
                                    <h2 className="mt-2 text-base font-semibold tracking-tight text-foreground sm:text-lg">
                                        {entry.title}
                                    </h2>
                                    {entry.place ? (
                                        <p className="mt-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted">
                                            <span
                                                aria-hidden
                                                className={`h-1 w-1 shrink-0 ${entryAccent.marker}`}
                                            />
                                            <span>{entry.place}</span>
                                        </p>
                                    ) : null}
                                    {entry.points.length > 0 ? (
                                        <ul className="mt-3 flex flex-col gap-2 border-t border-white/5 pt-3">
                                            {entry.points.map((point, pointIndex) => (
                                                <li
                                                    key={`${pointIndex}-${point}`}
                                                    className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                                                >
                                                    <span
                                                        aria-hidden
                                                        className={`mt-[0.45rem] h-1 w-1 shrink-0 ${entryAccent.marker}`}
                                                    />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </article>

                                <div className="relative hidden md:col-start-2 md:row-start-1 md:block">
                                    <span
                                        aria-hidden
                                        className={`absolute top-6 h-px w-1/2 bg-white/10 ${isLeft ? "left-0" : "right-0"}`}
                                    />
                                    <span
                                        aria-hidden
                                        className={`absolute top-6 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border bg-background ${entryAccent.border}`}
                                    />
                                </div>
                            </li>
                        )
                    })}
                </TimelineOverlap>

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
