import CredentialsSection from "./CredentialsSection";
import EducationTimeline from "./EducationTimeline";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <section className="content-section about-section" id="about">
      <SectionHeading title="ABOUT ME" />
      <div className="about-grid">
        <div className="about-intro" data-reveal>
          <p className="section-kicker">A LITTLE ABOUT ME</p>
          <h3 className="about-statement">
            Thoughtful code.
            <br />
            Meaningful experiences.
          </h3>
          <p className="section-copy">
            I&apos;m Mahabub Hasan, a full stack developer based in Bangladesh.
            I build practical web applications with responsive interfaces and
            clean, thoughtful code.
            I&apos;m currently learning Next.js, TypeScript and full-stack
            development.
            I&apos;m seeking internships, entry-level or junior roles, and
            freelance projects where I can learn and contribute.
          </p>
        </div>
        <EducationTimeline />
      </div>
      <CredentialsSection />
    </section>
  );
}
