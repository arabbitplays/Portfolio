import fs from 'fs'
import path from 'path'

export const AI_USAGE_LEVELS = ["none", "read", "write", "all vibes"] as const

export type AiUsage = (typeof AI_USAGE_LEVELS)[number]

export function isAiUsage(value: unknown): value is AiUsage {
    return typeof value === "string" && (AI_USAGE_LEVELS as readonly string[]).includes(value)
}

export type ProjectData = {
    slug: string
    title: string
    short_description: string
    preview_image: string
    git?: string
    tags: string
    tldr: string[]
    description: string
    technologies: string[]
    images: string[]
    ai_usage?: AiUsage
}

const projects_dir = path.join(process.cwd(), 'data/projects')

export async function getProjects(): Promise<ProjectData[]> {
    const filenames = fs.readdirSync(projects_dir).filter((file) => file.endsWith('.json')).sort();
    const projects: ProjectData[] = filenames.map((file) => {
        const file_path = path.join(projects_dir, file)
        const content = fs.readFileSync(file_path, 'utf8')
        return JSON.parse(content) as ProjectData
    })
    return projects
}

export async function getProject(slug: string): Promise<ProjectData | null> {
    const file_path = path.join(projects_dir, `${slug}.json`)
    console.log(slug)
    if (!fs.existsSync(file_path)) return null

    const content = fs.readFileSync(file_path, 'utf8')
    return JSON.parse(content) as ProjectData
}
