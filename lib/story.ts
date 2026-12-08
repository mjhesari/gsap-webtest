export type Chapter = {
  id: string;
  range: [number, number]; // [start, end] as fraction of total scroll (0-1)
  eyebrow: string;
  title?: string;
  body?: string;
  tags?: string[];
  /** Labels orbiting the logo in the 3D scene for this chapter */
  skills?: string[];
};

// These ranges are the single source of truth for the whole narrative.
// The 3D scene (lib/scrollState progress) and the HTML text overlay both
// read from this file so the story and the visuals never drift apart.
export const chapters: Chapter[] = [
  {
    id: "intro",
    range: [0, 0.15],
    eyebrow: "CH.01 — Origin",
    title: "Hi, I'm MJ Hesari 👋",
    body: "Web Developer",
    skills: ["Web Developer", "Full Stack"],
  },
  {
    id: "backend",
    range: [0.15, 0.4],
    eyebrow: "CH.02 — Foundation",
    tags: ["NestJS", "MongoDB", "PostgreSQL", "Firebase"],
    skills: ["NestJS", "MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    id: "frontend",
    range: [0.4, 0.55],
    eyebrow: "CH.03 — Structure",
    tags: ["Next.js", "React", "TypeScript", "TailwindCSS", "HeroUI"],
    skills: ["Next.js", "React", "TypeScript", "TailwindCSS", "HeroUI"],
  },
  {
    id: "approach",
    range: [0.55, 0.65],
    eyebrow: "CH.04 — Convergence",
    title: "Turning complex ideas into simple, scalable, beautiful products",
    skills: ["Simple", "Scalable", "Beautiful"],
  },
  {
    id: "core",
    range: [0.65, 0.75],
    eyebrow: "CH.05 — Unity",
    skills: ["Backend", "Frontend", "Full Stack"],
  },
  {
    id: "projects",
    range: [0.75, 0.9],
    eyebrow: "CH.06 — Output",
    title: "Recent work",
    body: "Modern web applications & PWAs, built end to end.",
    skills: ["Web Apps", "PWAs", "End to End", "mj-hesari.netlify.app"],
  },
  {
    id: "contact",
    range: [0.9, 1],
    eyebrow: "CH.07 — Invitation",
    skills: ["Gmail", "LinkedIn", "Telegram", "WhatsApp"],
  },
];

export function chapter(id: string): Chapter {
  const ch = chapters.find((c) => c.id === id);
  if (!ch) throw new Error(`Unknown chapter: ${id}`);
  return ch;
}

export function chapterRange(id: string): [number, number] {
  return chapter(id).range;
}

// Camera positions keyed by chapter — times come from chapter.range[0].
const CAMERA_AT: Record<Chapter["id"], [number, number, number]> = {
  intro: [0, 0, 9],
  backend: [-1.2, 0.4, 7],
  frontend: [1.2, 0.2, 5.5],
  approach: [0, 0.3, 5],
  core: [0, 0, 4],
  projects: [0, 0.6, 6],
  contact: [0, 0, 8],
};

export function cameraKeyframes(): [number, number, number, number][] {
  const keys: [number, number, number, number][] = chapters.map((ch) => [
    ch.range[0],
    ...CAMERA_AT[ch.id],
  ]);
  keys.push([1, 0, 0.2, 9]);
  return keys;
}

export function chapterAtProgress(p: number): Chapter {
  for (const ch of chapters) {
    if (p >= ch.range[0] && p < ch.range[1]) return ch;
  }
  return chapters[chapters.length - 1];
}

/** Fade in/out at chapter edges — used for skill badge opacity */
export function chapterPresence(p: number, ch: Chapter): number {
  const [start, end] = ch.range;
  const len = end - start;
  const fade = Math.min(len * 0.2, 0.04);
  const enter = (p - start) / fade;
  const exit = (end - p) / fade;
  return Math.min(1, Math.max(0, enter), Math.max(0, exit));
}

export function skillsForChapter(ch: Chapter): string[] {
  return ch.skills ?? ch.tags ?? (ch.body ? [ch.body] : []);
}
