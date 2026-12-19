import Image from "next/image";
import CursorGlow from "./CursorGlow";
import DesktopSidebar from "./DesktopSidebar";
import ExperienceTimeline from "./ExperienceTimeline";
import Footer from "./Footer";
import Section from "./AnimatedSection";
import { External, Tags } from "./EntryParts";
import { certifications, education, experience, personalInfo, projects, skills, writing } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <>
      <CursorGlow />
      <div className="portfolio" id="top">
        <DesktopSidebar />
        <main id="content" tabIndex={-1}>
          <Section id="experience">
            <ExperienceTimeline roles={experience} />
            <div className="cv-link"><External url={personalInfo.cv}>View full CV (PDF)</External></div>
          </Section>

          <Section id="education">
            <article className="row linked">
              <span className="date">{education.period}</span>
              <div>
                <h3><External url={education.url}>{education.institution}</External></h3>
                <p className="degree">{education.degree}</p>
                <p>{education.modules.join(" · ")}</p>
              </div>
            </article>
          </Section>

          <Section id="projects">
            <ul className="entries">
              {projects.map(project => (
                <li className="row linked project" key={project.title}>
                  <Image src={project.image} alt="" width={180} height={114} unoptimized />
                  <div>
                    <h3><External url={project.url}>{project.title}</External></h3>
                    <p>{project.summary}</p>
                    <Tags tags={project.tags} />
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="writing">
            <ul className="entries posts">
              {writing.map(post => (
                <li className="row linked" key={post.url}>
                  <span className="date">{post.date}</span>
                  <h3><External url={post.url}>{post.title}</External></h3>
                </li>
              ))}
            </ul>
            <div className="cv-link"><External url={personalInfo.substackUrl}>More on Substack</External></div>
          </Section>

          <Section id="skills">
            <dl className="skills">
              {skills.map(({ label, text }) => (
                <div key={label} className="row">
                  <dt>{label}</dt><dd>{text}</dd>
                </div>
              ))}
              <div className="row" id="certifications">
                <dt>Certificates</dt>
                <dd className="certs">
                  {certifications.map(c => (
                    <External key={c.url} url={c.url}>{c.name} · {c.issuer}</External>
                  ))}
                </dd>
              </div>
            </dl>
          </Section>
          <Footer />
        </main>
      </div>
    </>
  );
}
