import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { AnimatePresence, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { certifications as certs } from "./content";
import { ImagePreview } from "./ImagePreview";
import "./Certifications.css";

type Certificate = (typeof certs.items)[number];

export function Certifications() {
  const root = useRef<HTMLElement>(null);
  const visible = useInView(root);
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [preview, setPreview] = useState<Certificate | null>(null);
  const [viewport, carousel] = useEmblaCarousel(
    {
      loop: true,
      align: (width) => width * 0.035,
      breakpoints: { "(max-width: 700px)": { align: "center" } },
    },
    [AutoScroll({ playOnInit: false, speed: 0.7, startDelay: 750 })],
  );

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        setMotion(true);
        gsap.from(".cert-heading path", {
          strokeDashoffset: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            once: true,
          },
        });
        return () => setMotion(false);
      });
      return () => media.revert();
    },
    { scope: root },
  );

  const playing = visible && motion && !paused && !hovered && !preview;
  useEffect(() => {
    if (!carousel || !playing) return;
    const scroll = carousel.plugins().autoScroll;
    const resume = () => scroll.play();
    resume();
    carousel.on("reInit", resume).on("pointerUp", resume);
    return () => {
      carousel.off("reInit", resume).off("pointerUp", resume);
      scroll.stop();
    };
  }, [carousel, playing]);

  function step(direction: "scrollPrev" | "scrollNext") {
    if (!carousel) return;
    carousel.plugins().autoScroll.stop();
    setPaused(true);
    carousel[direction](!motion);
  }

  return (
    <section id="certifications" ref={root} aria-labelledby="cert-title">
      <div className="cert-toolbar">
        <h2 className="cert-heading" id="cert-title">
          {certs.heading}
          <svg aria-hidden viewBox="0 0 320 22">
            <path
              pathLength="1"
              strokeDasharray="1"
              d="M4 17Q103 2 214 5L166 15Q252 4 316 10"
            />
          </svg>
        </h2>
        <div className="cert-controls">
          {motion && (
            <button
              type="button"
              className="cert-play"
              onClick={() => setPaused(!paused)}
            >
              <svg aria-hidden viewBox="0 0 20 20">
                <path
                  d={paused ? "M4 2 18 10 4 18Z" : "M4 3h4v14H4zM12 3h4v14h-4z"}
                />
              </svg>
              {paused ? certs.play : certs.pause}
            </button>
          )}
          <button
            type="button"
            aria-label={certs.previous}
            onClick={() => step("scrollPrev")}
          >
            <svg aria-hidden viewBox="0 0 24 24">
              <path d="M21 12H3m8-8-8 8 8 8" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={certs.next}
            onClick={() => step("scrollNext")}
          >
            <svg aria-hidden viewBox="0 0 24 24">
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className="cert-viewport"
        ref={viewport}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <ul className="cert-row">
          {certs.items.map((item) => (
            <li
              key={item.image}
              className={item.width / item.height > 1.6 ? "wide" : undefined}
            >
              <button
                type="button"
                className="cert-card"
                aria-haspopup="dialog"
                title={certs.preview + " " + item.name}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible"))
                    setPaused(true);
                }}
                onClick={() => setPreview(item)}
              >
                <img
                  src={item.thumbnail}
                  width={item.width}
                  height={item.height}
                  alt=""
                  loading={visible ? "eager" : "lazy"}
                  fetchPriority="low"
                  draggable={false}
                />
                <span className="cert-caption">
                  <strong>{item.name}</strong>
                  <span>{item.date}</span>
                </span>
                {item.team && <span className="cert-team">{item.team}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {preview && (
          <ImagePreview
            item={preview}
            openOriginal
            close={() => setPreview(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
