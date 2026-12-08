import Scene from "@/components/Scene";
import ScrollTracker from "@/components/ScrollTracker";
import ChapterBlock from "@/components/ChapterBlock";
import ProjectCard from "@/components/ProjectCard";
import ContactRow from "@/components/ContactRow";
import { chapters } from "@/lib/story";

const [intro, backend, frontend, approach, core, projects, contact] = chapters;

// Total scroll length of the whole story. Each section's height below is
// this value multiplied by that chapter's share of the 0-1 range in
// lib/story.ts, so the text and the 3D scene always stay in sync.
const TOTAL_VH = 750;
const heightFor = (c: (typeof chapters)[number]) => `${(c.range[1] - c.range[0]) * TOTAL_VH}vh`;

export default function Home() {
  return (
    <>
      <Scene />
      <ScrollTracker />

      <main className="relative z-10">
        {/* 0–15% — lone point in the void */}
        <section
          style={{ height: heightFor(intro) }}
          className="flex items-center justify-center px-6"
        >
          <ChapterBlock chapter={intro} align="center" initialVisible />
        </section>

        {/* 15–40% — backend structure forms */}
        <section
          style={{ height: heightFor(backend) }}
          className="flex items-center px-6 md:px-16"
        >
          <ChapterBlock chapter={backend} align="left" />
        </section>

        {/* 40–55% — frontend structure forms */}
        <section
          style={{ height: heightFor(frontend) }}
          className="flex items-center justify-end px-6 md:px-16"
        >
          <ChapterBlock chapter={frontend} align="right" />
        </section>

        {/* 55–65% — two structures approach each other */}
        <section
          style={{ height: heightFor(approach) }}
          className="flex items-center justify-center px-6"
        >
          <ChapterBlock chapter={approach} align="center" />
        </section>

        {/* 65–75% — merge into glowing MJ core (3D carries the story) */}
        <section style={{ height: heightFor(core) }} aria-hidden />

        {/* 75–90% — projects detach from the core */}
        <section
          style={{ height: heightFor(projects) }}
          className="flex items-center px-6 md:px-16"
        >
          <ChapterBlock chapter={projects} align="left">
            <div className="grid gap-3 mt-2 w-full sm:w-[420px]">
              <ProjectCard
                title="All projects"
                description="Modern web apps & PWAs — full list and live demos."
                href="https://mj-hesari.netlify.app"
              />
            </div>
          </ChapterBlock>
        </section>

        {/* 90–100% — single lantern, calm pulse */}
        <section
          style={{ height: heightFor(contact) }}
          className="flex items-center justify-center px-6"
        >
          <ChapterBlock chapter={contact} align="center">
            <ContactRow />
          </ChapterBlock>
        </section>
      </main>
    </>
  );
}
