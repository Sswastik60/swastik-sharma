import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { skills, profile } from "./content";
import "./Skills.css";

export function Skills() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        const trigger = {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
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
        gsap.from(".stickers li", {
          scale: 0.65,
          rotation: -12,
          stagger: 0.05,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".stickers", start: "top 95%" },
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
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
