import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { getProject, getProjects, isAiUsage, type AiUsage } from "@/lib/projects"
import { getAccent, type Accent } from "@/lib/colors"

export async function generateStaticParams() {
    const projects = await getProjects();
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

function count(value: number) {
    return String(value).padStart(2, "0")
}

function fileName(path: string) {
    return path.split("/").filter(Boolean).pop() ?? path
}

type PanelProps = {
    id: string
    title: string
    meta?: string
    accent: Accent
    children: ReactNode
    bodyClassName?: string
}

function Panel({ id, title, meta, accent, children, bodyClassName = "p-4 sm:p-5" }: PanelProps) {
    return (
        <section
            aria-labelledby={`${id}-title`}
            className={`relative border bg-black/20 ${accent.border}`}
        >
            <h2
                id={`${id}-title`}
                className="absolute -top-1.5 left-3 flex items-center gap-2 bg-background px-2 text-[10px] leading-none"
            >
                <span className={`uppercase tracking-[0.25em] ${accent.text}`}>{title}</span>
                {meta ? <span className="tracking-wide text-white/30">{meta}</span> : null}
            </h2>
            <div className={bodyClassName}>{children}</div>
        </section>
    )
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-b border-white/5 py-2 text-xs first:pt-0 last:border-b-0 last:pb-0">
            <dt className="pt-0.5 text-[10px] uppercase tracking-[0.15em] text-muted">{label}</dt>
            <dd className="min-w-0 text-foreground">{children}</dd>
        </div>
    )
}

function Key({ children }: { children: ReactNode }) {
    return (
        <kbd className="inline-flex h-5 min-w-5 items-center justify-center border border-white/15 bg-white/5 px-1 font-mono text-[10px] text-foreground">
            {children}
        </kbd>
    )
}

const aiUsageStyles: Record<AiUsage, string> = {
    none: "border-white/15 bg-white/5 text-muted",
    read: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    write: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    "all vibes": "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
}

export default async function ProjectPage({
    params,
} : {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const project = await getProject(slug)

    if (!project) {
        return <div> Project not found! </div>
    }

    const accent = getAccent(project.slug)
    const tags = project.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
    const repo = project.git.replace(/^https?:\/\//, "")
    const aiUsage = isAiUsage(project.ai_usage) ? project.ai_usage : undefined

    return (
        <main className="min-h-screen bg-background px-4 py-6 font-mono text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                    <Panel
                        id="overview"
                        title="overview"
                        meta={`~/projects/${project.slug}`}
                        accent={accent}
                        bodyClassName="flex h-full flex-col gap-5 p-4 sm:p-5"
                    >
                        <div className="flex flex-col gap-3">
                            <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                {project.title}
                            </h1>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted">
                                {project.short_description}
                            </p>
                        </div>
                        <div className="mt-auto flex flex-wrap gap-2 border-t border-white/5 pt-4">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[11px] ${accent.border} ${accent.background} ${accent.text}`}
                                >
                                    <span className={`h-1 w-1 ${accent.marker}`} aria-hidden />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </Panel>

                    <Panel
                        id="preview"
                        title="preview"
                        meta={fileName(project.preview_image)}
                        accent={accent}
                        bodyClassName="p-3"
                    >
                        <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-black/40">
                            <Image
                                src={project.preview_image}
                                alt={`${project.title} preview`}
                                fill
                                preload
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover"
                            />
                        </div>
                    </Panel>
                </div>

                <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <div className="flex flex-col gap-4">
                        <Panel
                            id="tldr"
                            title="tldr"
                            meta={`${count(project.tldr.length)} entries`}
                            accent={accent}
                        >
                            <ul className="divide-y divide-white/5">
                                {project.tldr.map((bullet, index) => (
                                    <li key={bullet} className="flex items-start gap-3 py-2.5 text-sm first:pt-0 last:pb-0">
                                        <span className={`w-6 shrink-0 pt-0.5 text-[10px] tabular-nums ${accent.textMuted}`}>
                                            {count(index + 1)}
                                        </span>
                                        <span className="leading-relaxed text-foreground">{bullet}</span>
                                    </li>
                                ))}
                            </ul>
                        </Panel>

                        <div className="grid gap-4 md:grid-cols-2">
                            <Panel id="introduction" title="introduction" accent={accent}>
                                <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
                                    {project.introduction}
                                </p>
                            </Panel>

                            <Panel id="description" title="description" accent={accent}>
                                <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
                                    {project.description}
                                </p>
                            </Panel>
                        </div>
                    </div>

                    <aside className="flex flex-col gap-4">
                        <Panel id="spec" title="spec" accent={accent}>
                            <dl className="flex flex-col">
                                <SpecRow label="stack">
                                    <ul className="flex flex-col gap-1">
                                        {project.technologies.map((tech) => (
                                            <li key={tech} className="flex items-center gap-2">
                                                <span className={`h-1 w-1 ${accent.marker}`} aria-hidden />
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </SpecRow>
                                <SpecRow label="ai usage">
                                    <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] uppercase tracking-wider ${aiUsage ? aiUsageStyles[aiUsage] : "border-white/15 bg-white/5 text-muted"}`}>
                                        <span className="h-1 w-1 bg-current" aria-hidden />
                                        {aiUsage ?? "not specified"}
                                    </span>
                                </SpecRow>
                                <SpecRow label="source">
                                    <a
                                        href={project.git}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`break-all transition-colors hover:text-white ${accent.text}`}
                                    >
                                        {repo}
                                    </a>
                                </SpecRow>
                            </dl>
                        </Panel>
                    </aside>
                </div>

                <Panel
                    id="gallery"
                    title="gallery"
                    meta={`${count(project.images.length)} captures`}
                    accent={accent}
                >
                    {project.images.length > 0 ? (
                        <div className="grid gap-3 sm:grid-cols-2">
                            {project.images.map((image, index) => (
                                <figure key={image} className="flex flex-col gap-2">
                                    <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-black/40">
                                        <Image
                                            src={image}
                                            alt={`${project.title} capture ${index + 1}`}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <figcaption className="flex items-center justify-between gap-2 text-[10px] text-muted">
                                        <span className="truncate">{fileName(image)}</span>
                                        <span className={`tabular-nums ${accent.textMuted}`}>{count(index + 1)}</span>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    ) : (
                        <div className={`flex items-center gap-2 border border-dashed px-3 py-6 text-xs text-muted ${accent.border}`}>
                            <span className={accent.text} aria-hidden>{"//"}</span>
                            <span>no additional captures</span>
                        </div>
                    )}
                </Panel>

                <footer className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-muted">
                    <div className="flex flex-wrap items-center gap-4">
                        <Link href="/projects" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                            <Key>←</Key>
                            <span>all projects</span>
                        </Link>
                        <a
                            href={project.git}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                        >
                            <Key>↗</Key>
                            <span>repository</span>
                        </a>
                    </div>
                    <span className="text-white/30">{project.slug} / eof</span>
                </footer>
            </div>
        </main>
    )
}
