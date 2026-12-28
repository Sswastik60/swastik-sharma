import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { profile as p } from "./content";

// Trace the ink print in its native 1086 × 1448 coordinates.
const outline =
  "M292 1040L304 988L331 898L345 791Q354 714 447 656L530 569L502 518Q442 538 433 504L409 414Q372 426 357 380Q352 352 397 345L390 313Q361 307 372 277Q340 269 349 236L373 230Q352 181 477 167Q563 119 666 156L680 173Q741 166 763 239Q791 308 751 346Q749 387 727 408L692 481L685 506Q723 501 755 552L893 613Q1026 664 1029 939L1042 1040Z";
export function Portrait() {
  const root = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState(false);
  useGSAP(
    () => {
      const el = root.current!,
        svg = el.querySelector("svg")!,
        blob = el.querySelector("#blob")!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const touch = matchMedia("(pointer:coarse)").matches;
        let x = 520,
          y = 360,
          tx = x,
          ty = y,
          r = 0,
          active = false,
          visible = false;
        const move = (e: PointerEvent) => {
          const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
            svg.getScreenCTM()!.inverse(),
          );
          tx = point.x;
          ty = point.y;
          active = true;
        };
        const leave = () => {
          active = false;
        };
        const up = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") leave();
        };
        const tick = (time: number) => {
          if (!visible || (!active && !touch && r < 0.1)) return;
          if (touch && !active) {
            tx = 545 + Math.sin(time * 1.2) * 144;
            ty = 405 + Math.cos(time * 0.9) * 216;
          }
          x += (tx - x) * 0.17;
          y += (ty - y) * 0.17;
          r += ((active || touch ? 210 : 0) - r) * 0.12;
          const points = Array.from({ length: 56 }, (_, i) => {
            const a = (i * Math.PI) / 28;
            const d =
              r *
              (1 +
                0.07 * Math.sin(4 * a + time * 3) +
                0.04 * Math.cos(7 * a - time * 2) +
                0.05 * Math.sin(3 * a + time));
            return (
              (i ? "L" : "M") +
              (x + Math.cos(a) * d) +
              " " +
              (y + Math.sin(a) * d)
            );
          });
          blob.setAttribute("d", points.join("") + "Z");
        };
        const observer = new IntersectionObserver(
          ([entry]) => (visible = entry.isIntersecting),
        );
        observer.observe(el);
        svg.addEventListener("pointermove", move);
        svg.addEventListener("pointerdown", move);
        svg.addEventListener("pointerleave", leave);
        svg.addEventListener("pointerup", up);
        svg.addEventListener("pointercancel", leave);
        gsap.ticker.add(tick);
        return () => {
          observer.disconnect();
          gsap.ticker.remove(tick);
          svg.removeEventListener("pointermove", move);
          svg.removeEventListener("pointerdown", move);
          svg.removeEventListener("pointerleave", leave);
          svg.removeEventListener("pointerup", up);
          svg.removeEventListener("pointercancel", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className={"portrait" + (ink ? " show-ink" : "")}>
      <svg
        className="face"
        viewBox="80 -20 986 986"
        role="img"
        aria-label={p.portrait}
      >
        <defs>
          <image id="print" href={p.drawing} width="1086" height="1448" />
          <clipPath id="cut">
            <path d={outline} />
          </clipPath>
          {/* Chalk has more blue than the yellow paper. Isolate the original
              white marks so they can wiggle independently of the drawing. */}
          <filter id="chalk-rays" colorInterpolationFilters="sRGB">
            <feColorMatrix
              values="1 0 0 0 0
                                   0 1 0 0 0
                                   0 0 1 0 0
                                   0 0 2.6 0 -1.45"
            />
          </filter>
          <filter id="soft">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <mask
            id="reveal"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1086"
            height="1000"
          >
            <path id="blob" fill="white" filter="url(#soft)" />
          </mask>
          <path
            id="star"
            d="M0 -34Q4 -4 28 0Q4 3 0 34Q-6 3 -28 0Q-3 -6 0 -34"
          />
        </defs>
        <use href="#print" className="rays" filter="url(#chalk-rays)" />
        <use href="#star" x="152" y="418" />
        <use
          href="#star"
          transform="translate(906 506) scale(.9)"
          fill="var(--ink)"
        />
        <use href="#star" transform="translate(953 469) scale(.55)" />
        <path d={outline} className="halo" />
        <g clipPath="url(#cut)">
          <use href="#print" />
          <use href="#print" className="ink" mask="url(#reveal)" />
        </g>
      </svg>
      <button className="hint" aria-pressed={ink} onClick={() => setInk(!ink)}>
        <span className="mouse">{p.hint}</span>
        <span className="touch">{p.touch}</span>
        <span className="toggle">{p.toggle}</span>
        <svg viewBox="0 0 86 40" aria-hidden>
          <path d="M78 3Q60 40 5 22M17 14 4 22 13 34" />
        </svg>
      </button>
    </div>
  );
}
