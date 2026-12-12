export const border_colors = [
  "border-cyan-500",
  "border-lime-500",
  "border-pink-500",
  "border-violet-500",
] as const;

export const decoration_colors = [
  "decoration-cyan-500",
  "decoration-lime-500",
  "decoration-pink-500",
  "decoration-violet-500",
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
];

export function getAccentAt(index: number, offset = 0): Accent {
    const normalized = (((index + offset) % accents.length) + accents.length) % accents.length;
    return accents[normalized];
}

export const greenAccent: Accent = {
  border: "border-green-500/35",
  text: "text-green-400",
  textMuted: "text-green-400/70",
  background: "bg-green-500/10",
  marker: "bg-green-400",
};

export const redAccent: Accent = {
  border: "border-red-500/35",
  text: "text-red-400",
  textMuted: "text-red-400/70",
  background: "bg-red-500/10",
  marker: "bg-red-400",
};
