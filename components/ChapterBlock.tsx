"use client";

import { useEffect, useRef, useState } from "react";
import type { Chapter } from "@/lib/story";

export default function ChapterBlock({
  chapter,
  align = "left",
  initialVisible = false,
  children,
}: {
  chapter: Chapter;
  align?: "left" | "right" | "center";
  initialVisible?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(initialVisible);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const alignClass =
    align === "right" ? "items-end text-right ml-auto" : align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div
      ref={ref}
      className={`flex flex-col ${alignClass} max-w-md gap-4 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <span className="font-mono text-xs tracking-widest text-[#4f7cff] uppercase">
        {chapter.eyebrow}
      </span>
      {chapter.title && (
        <h2 className="font-display text-3xl md:text-4xl text-[#e8e8e6] leading-tight">
          {chapter.title}
        </h2>
      )}
      {chapter.body && (
        <p className="text-[#8a8a86] text-base leading-relaxed">{chapter.body}</p>
      )}
      {chapter.tags ? (
        <ul className={`flex flex-wrap gap-2 mt-1 ${align === "right" ? "justify-end" : ""}`}>
          {chapter.tags.map((tag) => (
            <li
              key={tag}
              className="font-mono text-xs px-2.5 py-1 rounded-full border border-[#2a2a2e] text-[#8a8a86]"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : chapter.skills ? (
        <ul className={`flex flex-wrap gap-2 mt-1 ${align === "right" ? "justify-end" : ""}`}>
          {chapter.skills.map((skill) => (
            <li
              key={skill}
              className="font-mono text-xs px-2.5 py-1 rounded-full border border-[#2a2a2e] text-[#8a8a86]"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}
