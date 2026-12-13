import Link from "next/link"
import Image from "next/image"
import type { ProjectData } from "@/lib/projects"
import type { Accent } from "@/lib/colors"
import { TuiKey } from "./TuiKey"
import { TuiPanel } from "./TuiPanel"

type PreviewProps = {
    project: ProjectData
    accent: Accent
}

export function ProjectPreview({ project, accent }: PreviewProps) {
    const tags = project.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
    const href = `/projects/${project.slug}`

    return (
        <TuiPanel
            id={`project-${project.slug}`}
            accent={accent}
            bodyClassName=""
        >
            <div className="flex flex-1 flex-col">
                <Link
                    href={href}
                    aria-label={`Open ${project.title}`}
                    className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-black/40"
                >
                    <Image
                        src={project.preview_image}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="pointer-events-none absolute right-2 bottom-2 border border-white/20 bg-black/70 px-1.5 py-0.5 text-[10px] text-white/80 opacity-0 transition-opacity group-hover:opacity-100">
                        [ open ]
                    </span>
                </Link>

                <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-start gap-2">
                            <span className={`mt-1.5 text-[10px] ${accent.text}`} aria-hidden>■</span>
                            <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                                <Link href={href} className="transition-colors hover:text-white">
                                    {project.title}
                                </Link>
                            </h2>
                        </div>
                        <p className="max-w-3xl text-sm leading-relaxed text-muted">
                            {project.short_description}
                        </p>
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2">
                        {tags.map((tag, tagIndex) => (
                            <span
                                key={`${tag}-${tagIndex}`}
                                className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[11px] ${accent.border} ${accent.background} ${accent.text}`}
                            >
                                <span className={`h-1 w-1 ${accent.marker}`} aria-hidden />
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3 text-[11px]">
                        {project.git ? (
                            <a
                                href={project.git}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted transition-colors hover:text-foreground"
                            >
                                ↗ github
                            </a>
                        ) : (
                            <span className="text-white/20">—</span>
                        )}
                        <Link href={href} className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-white">
                            <span>enter project</span>
                            <TuiKey>→</TuiKey>
                        </Link>
                    </div>
                </div>
            </div>
        </TuiPanel>
    )
}
