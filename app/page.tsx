import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { getAccentAt, greenAccent, redAccent, type Accent } from "@/lib/colors"
import { getProjects } from "@/lib/projects"
import { getResumeEntries } from "@/lib/resume"
import { TuiKey } from "@/ui/TuiKey"
import { TuiPanel } from "@/ui/TuiPanel"

function count(value: number) {
    return String(value).padStart(2, "0")
}

type EntryLinkProps = {
    href: string
    id: string
    title: string
    meta: string
    accent: Accent
    children: ReactNode
    action: string
}

function EntryLink({ href, id, title, meta, accent, children, action }: EntryLinkProps) {
    return (
        <Link href={href} className="group block h-full">
            <TuiPanel
                id={id}
                title={title}
                meta={meta}
                accent={accent}
                bodyClassName="flex h-full flex-col gap-3 p-4 sm:p-5"
            >
                <div className="text-sm leading-relaxed text-muted">{children}</div>
                <span className="mt-auto flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-foreground transition-colors group-hover:text-white">
                    <span>{action}</span>
                    <TuiKey>→</TuiKey>
                </span>
            </TuiPanel>
        </Link>
    )
}

type ContactLinkProps = {
    href: string
    label: string
    value: string
    hint: string
}

function ContactLink({ href, label, value, hint }: ContactLinkProps) {
    const external = href.startsWith("http")

    return (
        <a
            href={href}
            title={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="group flex min-w-0 items-center justify-between gap-3 border border-white/10 bg-black/20 px-3 py-2 transition-colors hover:border-white/25 hover:bg-white/5"
        >
            <span className="flex min-w-0 flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">{label}</span>
                <span className="truncate text-sm text-foreground transition-colors group-hover:text-white">
                    {value}
                </span>
            </span>
            <TuiKey>{hint}</TuiKey>
        </a>
    )
}

export default async function Home() {
    const projects = await getProjects()
    const resumeEntries = await getResumeEntries()
    const accent = getAccentAt(0)

    return (
        <main className="min-h-screen bg-background px-4 py-6 font-mono text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <TuiPanel id="home" title="home" meta="~/" accent={accent} bodyClassName="p-4 sm:p-5">
                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] uppercase tracking-[0.25em] text-muted">
                                    software developer
                                </span>
                                <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                                    Jakob Ostermann
                                </h1>
                            </div>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted">
                                I love to build low-level software and distributed systems. This site collects the
                                projects I have worked on, from my scientific work to software engineering jobs and my various pet projects.
                            </p>
                        </div>

                        <figure className="flex flex-col gap-2">
                            <div className="relative aspect-square w-full overflow-hidden border border-white/10 bg-black/40">
                                <Image
                                    src="/portrait.png"
                                    alt="Portrait of Jakob Ostermann"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 16rem"
                                    className="object-cover"
                                    priority
                                />
                                <span className="pointer-events-none absolute right-2 bottom-2 border border-white/20 bg-black/70 px-1.5 py-0.5 text-[10px] text-white/80">
                                    [ me ]
                                </span>
                            </div>
                            <figcaption className="flex items-center justify-between gap-2 text-[10px] text-muted">
                                <span className="truncate">portrait.png</span>
                                <span className={`tabular-nums ${accent.textMuted}`}>01</span>
                            </figcaption>
                        </figure>
                    </div>
                </TuiPanel>

                <div className="grid gap-4 sm:grid-cols-2">
                    <EntryLink
                        href="/projects"
                        id="entry-projects"
                        title="projects"
                        meta={`${count(projects.length)} entries`}
                        accent={greenAccent}
                        action="browse projects"
                    >
                        Pet project, scientific work, and more...
                    </EntryLink>

                    <EntryLink
                        href="/resume"
                        id="entry-resume"
                        title="resume"
                        meta={`${count(resumeEntries.length)} entries`}
                        accent={redAccent}
                        action="open resume"
                    >
                        Experience, education and selected roles, chronological.
                    </EntryLink>
                </div>

                <TuiPanel
                    id="contact"
                    title="contact"
                    meta=""
                    accent={getAccentAt(3)}
                    bodyClassName="grid gap-3 p-4 sm:p-5 lg:grid-cols-3"
                >
                    <ContactLink
                        href="mailto:osterjakob@gmail.com"
                        label="email"
                        value="osterjakob@gmail.com"
                        hint="@"
                    />
                    <ContactLink
                        href="https://github.com/arabbitplays"
                        label="github"
                        value="arabbitplays"
                        hint="↗"
                    />
                    <ContactLink
                        href="https://www.linkedin.com/in/jakob-ostermann-223b94368/"
                        label="linkedin"
                        value="jakob-ostermann"
                        hint="↗"
                    />
                </TuiPanel>

                <footer className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-muted">
                    <a
                        href="https://github.com/arabbitplays"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                    >
                        <TuiKey>↗</TuiKey>
                        <span>github</span>
                    </a>
                    <span className="text-white/30">jakob / eof</span>
                </footer>
            </div>
        </main>
    )
}
