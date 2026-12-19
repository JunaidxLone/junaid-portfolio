import SectionNav from "./MobileNav";
import SocialLink from "./SocialLink";
import { contactLinks, personalInfo } from "@/data/portfolio";

export default function DesktopSidebar() {
  return (
    <header className="profile">
      <div className="identity">
        <h1><a href="#top">{personalInfo.name}</a></h1>
        <p className="role">{personalInfo.headline}</p>
        <p className="location">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>
          </svg>
          {personalInfo.location}
        </p>
      </div>
      <SectionNav />
      <div className="profile-end" id="contact">
        <div className="skyline" aria-hidden="true" />
        <div className="profile-links">
          <ul className="socials" aria-label="Contact and profiles">
            {contactLinks.map(link => <li key={link.icon}><SocialLink link={link} /></li>)}
          </ul>
          <a className="download" href={personalInfo.cv} download="Junaid-Lone-CV.pdf">
            Download CV
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
