export default function ProjectCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block border border-[#2a2a2e] rounded-lg p-5 hover:border-[#4f7cff] transition-colors"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[#e8e8e6] text-lg">{title}</h3>
        <span className="text-[#4f7cff] opacity-0 group-hover:opacity-100 transition-opacity font-mono text-sm">
          →
        </span>
      </div>
      <p className="text-[#8a8a86] text-sm mt-2">{description}</p>
    </a>
  );
}
