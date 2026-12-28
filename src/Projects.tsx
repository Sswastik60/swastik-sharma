import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { work } from "./content";
import "./Projects.css";

type Project = (typeof work.items)[number];

function ScreenshotPreview({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const viewer = dialog.current!;
    viewer.showModal();
    return () => viewer.close();
  }, []);
  return (
    <m.dialog
      className="project-preview"
      ref={dialog}
      data-lenis-prevent
      aria-labelledby="preview-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <m.div
        className="preview-paper"
        initial={{ scale: 0.94, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 8 }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
      >
        <div className="preview-caption">
          <h3 id="preview-title">{project.name}</h3>
          <button type="button" aria-label={work.close} onClick={close}>
            ×
          </button>
        </div>
        <img
          src={project.image}
          width={project.width}
          height={project.height}
          alt={project.alt}
        />
      </m.div>
    </m.dialog>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<Project | null>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width:1000px) and (min-height:700px)",
          motion: "(prefers-reduced-motion:no-preference)",
        },
        (context) => {
          if (!context.conditions?.motion) return;
          const row = track.current!,
            section = root.current!;
          gsap.from(".project-heading", {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          });
          if (!context.conditions.desktop) {
            for (const card of row.children) {
              gsap.from(card, {
                y: 36,
                opacity: 0,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: card, start: "top 94%", once: true },
              });
            }
            return;
          }
          gsap.from(row.children, {
            y: 40,
            scale: 0.97,
            opacity: 0,
            stagger: 0.09,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 95%", once: true },
          });
          const travel = () =>
            Math.max(0, row.scrollWidth - section.clientWidth);
          if (!travel()) return;
          const animation = gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: section,
                pin: true,
                start: "top top",
                end: () => "+=" + travel(),
                scrub: 0.28,
                invalidateOnRefresh: true,
              },
            })
            .to(row, { x: () => -travel() }, 0)
            .from(
              ".project-progress span",
              { scaleX: 0.04, transformOrigin: "left" },
              0,
            );
          // Bring keyboard focus into the pinned viewport as users tab through the links.
          function onFocus(e: FocusEvent) {
            const card = (e.target as HTMLElement).closest("article");
            if (!card || !document.activeElement?.matches(":focus-visible"))
              return;
            const trigger = animation.scrollTrigger!;
            const bounds = card.getBoundingClientRect();
            if (bounds.left >= 0 && bounds.right <= section.clientWidth) return;
            const offset =
              card.offsetLeft - (section.clientWidth - card.offsetWidth) / 2;
            section.scrollLeft = 0;
            window.scrollTo(
              0,
              trigger.start + gsap.utils.clamp(0, travel(), offset),
            );
          }
          row.addEventListener("focusin", onFocus);
          return () => row.removeEventListener("focusin", onFocus);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section id="projects" ref={root}>
      <div className="project-heading">
        <h2>{work.heading}</h2>
        <div className="project-progress" aria-hidden>
          <span />
        </div>
      </div>
      <div className="track" ref={track}>
        {work.items.map((project) => (
          <article key={project.name}>
            <m.button
              type="button"
              className="project-shot"
              aria-label={work.preview + " " + project.name}
              aria-haspopup="dialog"
              onClick={() => setPreview(project)}
              whileHover={{ y: -5, scale: 1.015 }}
              whileFocus={{ y: -5, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 310, damping: 24 }}
            >
              <img
                src={project.thumbnail ?? project.image}
                alt={project.alt}
                loading="lazy"
                fetchPriority="low"
                width={project.width}
                height={project.height}
              />
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6" />
              </svg>
            </m.button>
            <h3>{project.name}</h3>
            <p>{project.desc}</p>
            <strong>{project.tech}</strong>
            <div className="links">
              <a
                href={project.url}
                aria-label={
                  project.name +
                  " — " +
                  (project.contribution ? work.pr : work.source)
                }
              >
                {project.contribution ? work.pr : work.source} ↗
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  aria-label={project.name + " — " + work.live}
                >
                  {work.live} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {preview && (
          <ScreenshotPreview project={preview} close={() => setPreview(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
