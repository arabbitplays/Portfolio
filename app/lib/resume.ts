import fs from "fs"
import path from "path"

export type ResumeEntry = {
    period: string
    title: string
    place?: string
    points: string[]
}

const resume_path = path.join(process.cwd(), "data/resume.json")

export async function getResumeEntries(): Promise<ResumeEntry[]> {
    const content = fs.readFileSync(resume_path, "utf8")
    return JSON.parse(content) as ResumeEntry[]
}
