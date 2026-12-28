import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { profile as p } from "./content";

// A shared silhouette keeps both illustrations registered.
const outline =
  "M268 795L274 669Q281 631 295 611Q306 520 357 495L401 433L391 404Q342 418 335 394L313 311Q286 326 286 283Q286 267 309 260Q307 243 315 226Q277 182 324 152Q349 91 454 109C550 112 586 200 536 342L520 347L521 362Q550 348 568 386L684 440Q777 486 799 786Z M309 266Q280 272 298 310L310 307Z";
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
        let x = 400,
          y = 290,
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
            tx = 424 + Math.sin(time * 1.2) * 108;
            ty = 310 + Math.cos(time * 0.9) * 165;
          }
          x += (tx - x) * 0.17;
          y += (ty - y) * 0.17;
          r += ((active || touch ? 160 : 0) - r) * 0.12;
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
        viewBox="70 0 740 740"
        role="img"
        aria-label={p.portrait}
      >
        <defs>
          <clipPath id="cut">
            <path clipRule="evenodd" d={outline} />
          </clipPath>
          <filter id="soft">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <mask
            id="reveal"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="864"
            height="800"
          >
            <path id="blob" fill="white" filter="url(#soft)" />
          </mask>
          <path
            id="star"
            d="M0 -34Q4 -4 28 0Q4 3 0 34Q-6 3 -28 0Q-3 -6 0 -34"
          />
        </defs>
        <g className="rays">
          <path d="M248 195l-34 -21 -10 15 -42 -26M301 112l-23 -33 -14 9 -25 -39M535 91l17 -32 17 10 23 -40M611 164l34 -27 11 15 43 -28M617 273l30 -8 5 14 45 -8" />
        </g>
        <use href="#star" x="180" y="370" />
        <use
          href="#star"
          transform="translate(689 361) scale(.8)"
          fill="var(--ink)"
        />
        <use href="#star" transform="translate(730 327) scale(.45)" />
        <path d={outline.split(" M")[0]} className="halo" />
        <g clipPath="url(#cut)">
          <image href={p.drawing} width="864" height="1152" />
          <image
            className="ink"
            href={p.paint}
            width="864"
            height="1152"
            mask="url(#reveal)"
          />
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
