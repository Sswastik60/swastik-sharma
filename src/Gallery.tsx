import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { gallery } from "./content";
import { ImagePreview } from "./ImagePreview";
import "./Gallery.css";

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState<
    (typeof gallery.photos)[number] | null
  >(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion:no-preference)", () => {
        const scrollTrigger = {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        };
        gsap.fromTo(
          "figure:first-child",
          { yPercent: 8 },
          { yPercent: -7, ease: "none", scrollTrigger },
        );
        gsap.fromTo(
          "figure:nth-child(2)",
          { yPercent: -5 },
          { yPercent: 6, ease: "none", scrollTrigger },
        );
        gsap.fromTo(
          "figure:last-child",
          { yPercent: 5 },
          { yPercent: -4, ease: "none", scrollTrigger },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <section id="gallery" ref={ref}>
      <h2>{gallery.title}</h2>
      <div className="photos">
        {gallery.photos.map((photo) => (
          <figure key={photo.image}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setPreview(photo)}
            >
              <img
                src={photo.image}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                fetchPriority="low"
              />
            </button>
            <figcaption>{photo.name}</figcaption>
          </figure>
        ))}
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
