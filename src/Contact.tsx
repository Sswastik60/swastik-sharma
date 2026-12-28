import { useState } from "react";
import { contact as c, skills, profile } from "./content";
import "./Contact.css";
export function Contact() {
  const [feedback, setFeedback] = useState("");
  const hasEmail = !c.email.startsWith("[");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(c.email);
      setFeedback(c.copied);
    } catch {
      setFeedback(c.failed);
    }
    setTimeout(() => setFeedback(""), 2500);
  }
  const tech = skills.groups.flatMap((group) => group.items);
  return (
    <section id="contact">
      <h2>{c.heading}</h2>
      <div className="reach">
        <div className="social">
          <a href={c.github}>{c.githubLabel} ↗</a>
          {c.linkedin.startsWith("[") ? (
            <span>{c.linkedin}</span>
          ) : (
            <a href={c.linkedin}>{c.network} ↗</a>
          )}
        </div>
        <img
          loading="lazy"
          src={c.portrait}
          alt={c.alt}
          width="907"
          height="1735"
        />
        <div className="mail">
          {hasEmail ? (
            <a href={"mailto:" + c.email}>{c.email}</a>
          ) : (
            <span>{c.email}</span>
          )}
          <button
            className="button"
            disabled={!hasEmail}
            onClick={copyEmail}
            aria-live="polite"
          >
            {feedback || c.copy}
          </button>
        </div>
      </div>
      <a className="up" href={profile.home}>
        {c.top} ↑
      </a>
      <div className="ribbon">
        {[0, 1, 2, 3].map((i) => (
          <div aria-hidden={i !== 0} key={i}>
            {tech.map(({ name }) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
