import Link from "next/link"
import { getAccentAt } from "@/lib/colors"
import { getProjects } from "@/lib/projects"
import { ProjectPreview } from "@/ui/ProjectPreview"
import { TuiKey } from "@/ui/TuiKey"
import { TuiPanel } from "@/ui/TuiPanel"

function count(value: number) {
    return String(value).padStart(2, "0")
}

export default async function Page() {
    const projects = await getProjects()
    const accent = getAccentAt(0)

    return (
        <main className="min-h-screen bg-background px-4 py-6 font-mono text-foreground sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <TuiPanel id="index" title="index" meta="~/projects" accent={accent}>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                                Projects
                            </h1>
                            <p className="text-sm leading-relaxed text-muted">
                                Select an entry to inspect the full project.
                            </p>
                        </div>
                        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted">
                            <span className={`h-1.5 w-1.5 ${accent.marker}`} aria-hidden />
                            {count(projects.length)} available
                        </span>
                    </div>
                </TuiPanel>

                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects.map((project, index) => (
                        <li key={project.slug} className="h-full">
                            <ProjectPreview project={project} accent={getAccentAt(index)} />
                        </li>
                    ))}
                </ul>

                <footer className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-muted">
                    <Link href="/" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                        <TuiKey>←</TuiKey>
                        <span>home</span>
                    </Link>
                    <span className="text-white/30">projects / eof</span>
                </footer>
            </div>
        </main>
    )
}
