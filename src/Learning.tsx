import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { learning as copy } from "./content";
import "./Learning.css";

export function Learning() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        const split = SplitText.create(ref.current!.querySelector("h2")!, {
          type: "words",
        });
        gsap.from(split.words, {
          opacity: 0,
          yPercent: 45,
          stagger: 0.14,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
        ref.current!.querySelectorAll("li").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 93%" } })
            .fromTo(
              row.querySelector("i"),
              { xPercent: -102 },
              { xPercent: 0, duration: 0.34, ease: "power2.in" },
            )
            .from(row.querySelector("h3"), { opacity: 0, duration: 0.01 })
            .to(row.querySelector("i"), {
              xPercent: 102,
              duration: 0.48,
              ease: "power2.out",
            });
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <section id="learning" ref={ref}>
      <h2>
        {copy.heading}
        <span aria-hidden>✳</span>
      </h2>
      <ol>
        {copy.items.map((topic, i) => (
          <li key={topic}>
            <span aria-hidden>0{i + 1}</span>
            <div>
              <h3>
                {topic}
                {i === 0 && <small>{copy.languages}</small>}
              </h3>
              <i />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
