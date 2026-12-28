import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { work } from "./content";
import "./Projects.css";

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width:1000px) and (min-height:700px) and (prefers-reduced-motion:no-preference)",
        () => {
          const row = track.current!,
            section = root.current!;
          const travel = () => row.scrollWidth - section.clientWidth;
          const animation = gsap.to(row, {
            x: () => -travel(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              pin: true,
              start: "top top",
              end: () => "+=" + travel(),
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          // Bring keyboard focus into the pinned viewport as users tab through the links.
          function onFocus(e: FocusEvent) {
            const card = (e.target as HTMLElement).closest("article");
            if (!card || !document.activeElement?.matches(":focus-visible"))
              return;
            const trigger = animation.scrollTrigger!;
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
      <h2>{work.heading}</h2>
      <div className="track" ref={track}>
        {work.items.map((project) => (
          <article key={project.name}>
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              width="1050"
              height="600"
            />
            <h3>{project.name}</h3>
            <p>{project.desc}</p>
            <strong>{project.tech}</strong>
            <div className="links">
              <a href={project.url}>
                {project.contribution ? work.pr : work.source} ↗
              </a>
              {project.demo && <a href={project.demo}>{work.live} ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
