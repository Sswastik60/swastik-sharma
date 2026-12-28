import { useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { skills, profile } from "./content";
import "./Skills.css";

export function Skills() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!active) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [active]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        const trigger = {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.35,
        };
        gsap.to(".marquee", {
          xPercent: -32,
          ease: "none",
          scrollTrigger: trigger,
        });
        gsap.from(".signature path", {
          strokeDashoffset: 1,
          ease: "none",
          scrollTrigger: { ...trigger, start: "top 78%", end: "top 12%" },
        });
        root.current!.querySelectorAll(".stickers").forEach((list) => {
          gsap.from(list.children, {
            y: 28,
            opacity: 0,
            scale: 0.8,
            rotation: (i) => (i % 2 ? 10 : -10),
            duration: 0.65,
            stagger: 0.065,
            ease: "back.out(1.35)",
            scrollTrigger: { trigger: list, start: "top 95%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section id="skills" ref={root}>
      <div className="sign">
        <h2 className="marquee">
          {skills.heading}
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} aria-hidden>
              {" "}
              ✳ {skills.heading}
            </span>
          ))}
        </h2>
        <svg aria-hidden className="signature" viewBox="0 0 560 210">
          <defs>
            <mask id="write">
              <path
                pathLength="1"
                strokeDasharray="1"
                stroke="white"
                strokeWidth="205"
                d="M0 105H560"
              />
            </mask>
          </defs>
          <text x="275" y="150" textAnchor="middle" mask="url(#write)">
            {profile.first}
          </text>
          <path
            pathLength="1"
            strokeDasharray="1"
            d="M70 180Q260 137 488 166Q375 160 268 189"
            stroke="currentColor"
            fill="none"
            strokeWidth="6"
          />
        </svg>
      </div>
      <div className="groups">
        {skills.groups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul className="stickers">
              {group.items.map(({ name, icon }) => (
                <li key={name}>
                  <m.button
                    type="button"
                    className="skill"
                    data-active={active === name}
                    onHoverStart={() => setActive(name)}
                    onHoverEnd={() => setActive(null)}
                    onFocus={() => setActive(name)}
                    onBlur={() => setActive(null)}
                    onClick={(event) => {
                      event.currentTarget.focus({ preventScroll: true });
                      setActive(name);
                    }}
                    whileTap={{ scale: 0.93 }}
                  >
                    <m.img
                      src={icon}
                      alt={name}
                      width="80"
                      height="80"
                      loading="lazy"
                      fetchPriority="low"
                      draggable={false}
                      animate={
                        active === name
                          ? { y: -8, scale: 1.12 }
                          : { y: 0, scale: 1 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 24,
                      }}
                    />
                    <span aria-hidden>{name}</span>
                  </m.button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
