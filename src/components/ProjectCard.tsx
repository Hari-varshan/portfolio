"use client";

import { motion, useSpring } from "framer-motion";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.45,
      ease: "easeOut" as const,
    },
  }),
};

function ExternalArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function ExpandPlusIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      className="h-3.5 w-3.5 text-grey/75 transition-all duration-300 ease-out group-hover:text-navy group-hover:rotate-90"
      aria-hidden="true"
    >
      <path d="M8 3.25V12.75" />
      <path d="M3.25 8H12.75" />
    </svg>
  );
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const isExternalLink = Boolean(project.href);

  /* ── 3D tilt via spring motion values ── */
  const rotateX = useSpring(0, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 22 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateX.set(((e.clientY - cy) / (rect.height / 2)) * -4);
    rotateY.set(((e.clientX - cx) / (rect.width / 2)) * 4);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const inner = (
    <>
      {/* Top row: category label + interaction indicator */}
      <div className="flex items-center justify-between gap-3 w-full">
        <span
          className={`text-[0.65rem] font-semibold uppercase tracking-widest ${
            isExternalLink ? "text-navy/75" : "text-grey"
          }`}
        >
          {project.category === "work" ? "Professional" : "Personal Project"}
        </span>

        {isExternalLink ? (
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 border border-accent/60
              px-3 py-1 text-[0.7rem] font-semibold tracking-wide text-navy
              transition-colors duration-200 group-hover:bg-accent/40"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{project.ctaLabel ?? "Live Site"}</span>
            <ExternalArrowIcon />
          </span>
        ) : (
          <span className="inline-flex items-center justify-center h-6 w-6">
            <ExpandPlusIcon />
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-[family-name:var(--font-geist-sans)] text-xl md:text-2xl font-semibold text-navy leading-snug">
        {project.title}
      </h3>

      {/* Description */}
      <p
        className={`text-sm md:text-base leading-relaxed ${
          isExternalLink ? "text-navy/75" : "text-grey"
        }`}
      >
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className={`rounded-full px-3 py-1 text-xs font-medium text-navy select-none ${
              isExternalLink
                ? "bg-cream/85 border border-accent/35"
                : "tech-tag bg-mint"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
    </>
  );

  const cardClasses = isExternalLink
    ? "group live-project-card flex flex-col justify-between gap-5 rounded-2xl bg-mint/75 border border-accent/60 p-6 md:p-8 shadow-sm shadow-accent/10 transition-[border-color,box-shadow] duration-200 hover:border-accent hover:shadow-lg hover:shadow-accent/15 cursor-pointer"
    : "group tilt-card flex flex-col justify-between gap-5 rounded-2xl bg-highlight/60 border border-transparent p-6 md:p-8 shadow-sm shadow-navy/[0.04] transition-[border-color,box-shadow] duration-200 hover:border-navy/15 hover:shadow-md cursor-pointer";

  return (
    <motion.div
      className={cardClasses}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
    >
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-5 h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
          aria-label={`Open ${project.title} website in a new tab`}
        >
          {inner}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="flex flex-col gap-5 h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
          aria-label={`View details for ${project.title}`}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
