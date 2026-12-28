import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { gallery } from "./content";
import "./Gallery.css";

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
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
          { yPercent: 11 },
          { yPercent: -10, ease: "none", scrollTrigger },
        );
        gsap.fromTo(
          "figure:last-child",
          { yPercent: -6 },
          { yPercent: 12, ease: "none", scrollTrigger },
        );
        gsap.from(".fan li", {
          xPercent: 0,
          rotation: 0,
          yPercent: 0,
          scrollTrigger: {
            trigger: ".fan",
            start: "top 95%",
            end: "center 66%",
            scrub: true,
          },
        });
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
          <figure key={photo.url}>
            <img
              src={photo.url}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <ul className="fan">
        {gallery.hobbies.map((hobby, i) => (
          <li key={i}>
            {hobby}
            <span aria-hidden>{["✺", "✦", "✳"][i]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
