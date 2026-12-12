import { isAiUsage, type AiUsage } from "@/lib/projects"

const aiUsageStyles: Record<AiUsage, string> = {
    none: "border-white/15 bg-white/5 text-muted",
    read: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    write: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    "all vibes": "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
}

export function AiUsageBadge({ value }: { value?: unknown }) {
    const aiUsage = isAiUsage(value) ? value : undefined

    return (
        <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] uppercase tracking-wider ${aiUsage ? aiUsageStyles[aiUsage] : "border-white/15 bg-white/5 text-muted"}`}>
            <span className="h-1 w-1 bg-current" aria-hidden />
            {aiUsage ?? "not specified"}
        </span>
    )
}
