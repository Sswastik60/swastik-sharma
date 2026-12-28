import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { LazyMotion, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./style.css";
import { profile as p } from "./content";
import { Portrait } from "./Portrait";
import { Contact } from "./Contact";
import { Gallery } from "./Gallery";
import { Projects } from "./Projects";
import { Certifications } from "./Certifications";
import { Learning } from "./Learning";
import { Skills } from "./Skills";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
const loadMotion = () => import("./motion").then((module) => module.default);
function App() {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // React mounts the sections after the browser's first fragment lookup.
    const section = document.getElementById(location.hash.slice(1));
    if (!section?.matches("section")) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (!active || location.hash !== "#" + section.id) return;
      ScrollTrigger.refresh();
      section.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      active = false;
    };
  }, []);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({ anchors: true, duration: 1.1 });
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.72 } })
          .from(".hero h1", { y: 18 })
          .from(
            ".hero h1 svg",
            { scaleX: 0, transformOrigin: "left", duration: 0.5 },
            0.16,
          )
          .from(".hero p", { y: 14, opacity: 0 }, 0.1)
          .from(".work, .hint", { y: 14, opacity: 0, stagger: 0.08 }, 0.24);
        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
      return () => mm.revert();
    },
    { scope },
  );
  return (
    <div ref={scope}>
      <header>
        <a className="brand" href={p.home}>
          <img alt="" width="32" height="32" src={p.mark} />
          {p.name}
        </a>
        <a className="button" href={p.footer}>
          {p.contact}
          <span aria-hidden>↗</span>
        </a>
      </header>
      <main>
        <section className="hero" id="home">
          <svg
            className="contours"
            aria-hidden
            viewBox="0 0 1440 880"
            preserveAspectRatio="none"
          >
            <defs>
              <path
                id="hill"
                d="M-80 -50C245 -6 530 286 213 353S104 723-68 881Z"
              />
            </defs>
            {[false, true].map((flip) => (
              <g
                key={String(flip)}
                transform={flip ? "translate(1440 880) rotate(180)" : ""}
              >
                {Array.from({ length: 14 }, (_, i) => (
                  <use
                    key={i}
                    href="#hill"
                    transform={`translate(${-32 * i} ${20 * i}) rotate(${-1.35 * i})`}
                  />
                ))}
              </g>
            ))}
          </svg>
          <h1>
            {p.hello}
            <span>
              {p.first}
              <svg aria-hidden viewBox="0 0 260 16">
                <path d="M1 12Q93-8 254 6L259 10Q112 3 14 15L21 12Z" />
              </svg>
            </span>
            <b>.</b>
          </h1>
          <p>{p.intro}</p>
          <div className="stage">
            <a className="button dark work" href={p.projects}>
              {p.work}
              <span aria-hidden>↓</span>
            </a>
            <Portrait />
          </div>
        </section>
        <Skills />
        <Learning />
        <Projects />
        <Certifications />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotion} strict>
        <App />
      </LazyMotion>
    </MotionConfig>
  </StrictMode>,
);
