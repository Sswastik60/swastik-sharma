import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { profile as p } from "./content";

// Trace the ink print in its native 1086 × 1448 coordinates.
const outline =
  "M137 1470L90 1320L103 1137L137 1037Q147 1004 195 963L398 797L470 747L505 735L507 719Q456 708 449 638Q420 608 429 585L400 553L398 518Q339 458 391 411Q370 331 492 286L550 249Q619 182 685 240L692 265Q749 213 846 316L865 342Q896 357 910 316Q927 335 916 357L936 347Q943 380 892 419L906 437Q883 471 850 479L851 526L907 542L904 568L880 631L848 644Q837 689 804 742L841 747Q853 715 916 742L913 779Q955 815 956 876L1001 1062Q1034 1064 1030 1099L1007 1161L1029 1196Q1069 1224 1053 1254L1048 1302L1021 1369Q1003 1420 930 1382L865 1328L866 1470Z";
export function Portrait() {
  const root = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState(false);
  // SVG images have no srcset. Reuse the source preloaded for this viewport.
  const [drawing] = useState(() =>
    matchMedia("(width <= 540px)").matches ? p.mobileDrawing : p.drawing,
  );
  useGSAP(
    () => {
      const el = root.current!,
        svg = el.querySelector("svg")!,
        blob = el.querySelector("#blob")!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const touch = matchMedia("(pointer:coarse)").matches;
        let x = 690,
          y = 610,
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
            tx = 665 + Math.sin(time * 1.2) * 165;
            ty = 725 + Math.cos(time * 0.9) * 260;
          }
          x += (tx - x) * 0.17;
          y += (ty - y) * 0.17;
          r += ((active || touch ? 255 : 0) - r) * 0.12;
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
        viewBox="-54 36 1412 1412"
        role="img"
        aria-label={p.portrait}
      >
        <defs>
          <image id="print" href={drawing} width="1086" height="1448" />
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
            height="1448"
          >
            <path id="blob" fill="white" filter="url(#soft)" />
          </mask>
          <path
            id="star"
            d="M0 -34Q4 -4 28 0Q4 3 0 34Q-6 3 -28 0Q-3 -6 0 -34"
          />
        </defs>
        <use href="#print" className="rays" filter="url(#chalk-rays)" />
        <use href="#star" x="175" y="177" />
        <use
          href="#star"
          transform="translate(1008 662) scale(1.2)"
          fill="var(--ink)"
        />
        <use href="#star" transform="translate(1061 613) scale(.65)" />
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
