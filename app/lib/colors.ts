export const border_colors = [
  "border-pink-500",
  "border-violet-500",
  "border-cyan-500",
  "border-lime-500",
] as const;

export const decoration_colors = [
  "decoration-pink-500",
  "decoration-violet-500",
  "decoration-cyan-500",
  "decoration-lime-500",
] as const;

export type Accent = {
  border: string;
  text: string;
  textMuted: string;
  background: string;
  marker: string;
};

export const accents: readonly Accent[] = [
  {
    border: "border-pink-500/35",
    text: "text-pink-400",
    textMuted: "text-pink-400/70",
    background: "bg-pink-500/10",
    marker: "bg-pink-400",
  },
  {
    border: "border-violet-500/35",
    text: "text-violet-400",
    textMuted: "text-violet-400/70",
    background: "bg-violet-500/10",
    marker: "bg-violet-400",
  },
  {
    border: "border-cyan-500/35",
    text: "text-cyan-400",
    textMuted: "text-cyan-400/70",
    background: "bg-cyan-500/10",
    marker: "bg-cyan-400",
  },
  {
    border: "border-lime-500/35",
    text: "text-lime-400",
    textMuted: "text-lime-400/70",
    background: "bg-lime-500/10",
    marker: "bg-lime-400",
  },
];

function hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return hash;
}

export function getColorIdx(key: string, offset: number): number {
    const color_idx = (Math.abs(hashString(key)) + offset) % border_colors.length;
    return color_idx;
}

export function getAccent(key: string, offset = 0): Accent {
    return accents[getColorIdx(key, offset)];
}
