"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/30 dark:bg-black/65"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            className="project-modal relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl
              bg-cream border border-navy/10 p-6 sm:p-8 shadow-xl shadow-navy/12 will-change-transform"
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 240,
                damping: 26,
                mass: 0.85,
              },
            }}
            exit={{
              opacity: 0,
              y: 14,
              scale: 0.97,
              transition: {
                duration: 0.2,
                ease: [0.4, 0, 1, 1],
              },
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-col gap-2">
              <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-grey">
                {project.category === "work" ? "Professional" : "Personal Project"}
              </span>
              <h3
                id="project-modal-title"
                className="font-[family-name:var(--font-geist-sans)] text-2xl sm:text-3xl font-bold text-navy leading-tight"
              >
                {project.title}
              </h3>
            </div>

            {/* Summary */}
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy/80">
              {project.description}
            </p>

            {/* Product & Use Case */}
            {project.useCase && (
              <div className="mt-6">
                <h4 className="font-[family-name:var(--font-geist-sans)] text-xs font-semibold uppercase tracking-widest text-grey mb-2">
                  Product &amp; Use Case
                </h4>
                <p className="text-sm sm:text-[0.95rem] leading-relaxed text-navy/75">
                  {project.useCase}
                </p>
              </div>
            )}

            {/* Key Capabilities */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-6">
                <h4 className="font-[family-name:var(--font-geist-sans)] text-xs font-semibold uppercase tracking-widest text-grey mb-2.5">
                  Key Capabilities
                </h4>
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/80"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-6 pt-5 border-t border-navy/10">
              <h4 className="font-[family-name:var(--font-geist-sans)] text-xs font-semibold uppercase tracking-widest text-grey mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="tech-tag rounded-full bg-mint px-3.5 py-1.5 text-xs font-medium text-navy select-none"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
