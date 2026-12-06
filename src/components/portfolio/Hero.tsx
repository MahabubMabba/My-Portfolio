import Image from "next/image";
import BrandMark from "./BrandMark";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow">FULL STACK WEB DEVELOPER — BANGLADESH</p>
        <h1 id="hero-title">
          <span>HEY, I&apos;M </span>
          <span className="accent">MAHABUB</span>
        </h1>
        <p className="hero-support" data-reveal>
          FULL STACK DEVELOPER CRAFTING DIGITAL EXPERIENCES.
        </p>
        <p className="intro" data-reveal>
          I turn ideas into functional, modern and meaningful web experiences
          through clean code and thoughtful design.
        </p>
      </div>

      <aside className="hero-aside" aria-label="Profile" data-reveal>
        <div className="portrait-art portrait-stage" data-reveal>
          <Image
            alt="Portrait of Mahabub Hasan"
            className="portrait-image"
            fill
            priority
            sizes="(max-width: 380px) 220px, (max-width: 620px) 240px, (max-width: 760px) 320px, (max-width: 900px) 34vw, (max-width: 1250px) 34vw, 460px"
            src="/image/mahabub-profile.webp"
          />
        </div>
        <div className="portrait-caption">
          <BrandMark />
        </div>
        <div className="availability">
          <span className="availability-label">BASED IN</span>
          <span className="location">BANGLADESH</span>
          <div className="hero-actions">
            <a
              className="pill-button outline-button"
              href="/Mahabub-Hasan-CV.pdf"
              download="Mahabub-Hasan-CV.pdf"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d="M10 2v10m0 0 4-4m-4 4L6 8M3 15.5h14" />
              </svg>
              DOWNLOAD CV
            </a>
            <a className="pill-button" href="#contact">
              LET&apos;S TALK <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </aside>
    </section>
  );
}
