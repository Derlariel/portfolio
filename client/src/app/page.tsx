import Image from "next/image";
import portrait from "@/assets/kongphob.png";
import { ActivityAlbumCard } from "@/components/activity-album";
import { CopyEmail } from "@/components/copy-email";
import { PortfolioNavigation } from "@/components/portfolio-navigation";
import { StackView } from "@/components/stack-view";
import { activityGroups } from "@/data/activities";
import { academy, experience } from "@/data/background";
import { contact, projects, skills } from "@/data/information";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "↓"}</span>;
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return <h2 className="section-heading" id={id}>{children}<span aria-hidden="true">.</span></h2>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="site-width header-inner">
          <a className="brand" href="#home" aria-label="Kongphob Kongsan, home">
            <span className="brand-mark" aria-hidden="true">K<span>.</span></span>
            <span>{contact.name}</span>
          </a>
          <PortfolioNavigation />
          <a className="header-contact" href="#contact">Get in touch <Arrow diagonal /></a>
        </div>
      </header>

      <main className="site-width" id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="type-label hero-kicker"><span aria-hidden="true" /> Application developer</p>
            <h1 id="hero-title">Kongphob<br />Kongsan<span>.</span></h1>
            <p className="hero-description">I build web applications, from the interfaces people use to the systems that make them work.</p>
            <div className="hero-links">
              <a className="button button-dark" href="#projects">Explore my work <Arrow /></a>
              <a className="text-link" href={contact.github}>GitHub <Arrow diagonal /></a>
            </div>
          </div>
          <StackView />
        </section>

        <section className="profile-strip" id="about" aria-label="About Kongphob">
          <div className="profile-person">
            <Image src={portrait} alt="" width={80} height={80} sizes="80px" />
            <div><strong>{contact.name}</strong><span>Bangkok, Thailand</span></div>
          </div>
          <p>Information Technology student at KMUTT, focusing on application development and the systems behind it.</p>
          <a className="text-link" href="#skills">Tech stack <Arrow /></a>
        </section>

        <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
          <div className="section-intro">
            <SectionHeading id="experience-title">Experience</SectionHeading>
          </div>
          <div className="experience-card">
            <div className="experience-head">
              <div><h3>{experience.role}</h3><p>{experience.organization}</p></div>
              <span className="type-label">{experience.period}</span>
            </div>
            <ul className="experience-list">
              {experience.highlights.map((item) => (
                <li key={item.title}><h4>{item.title}</h4><p>{item.description}</p></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
          <div className="section-intro">
            <SectionHeading id="projects-title">Selected work</SectionHeading>
            <p>Web applications and hardware-connected projects.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project" key={project.slug}>
                <div className={`project-image project-image--${project.slug}`}>
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1500px) 48vw, 660px"
                  />
                </div>
                <div className="project-content">
                  <p className="type-label project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tags" aria-label="Technologies">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-links">
                    {project.liveUrl && (
                      <a className="text-link" href={project.liveUrl} aria-label={`Live site for ${project.title}`}>Live site <Arrow diagonal /></a>
                    )}
                    {project.githubUrl && (
                      <a className="text-link" href={project.githubUrl} aria-label={`Source code for ${project.title}`}>Source code <Arrow diagonal /></a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section" id="academy" aria-labelledby="academy-title">
          <div className="section-intro">
            <SectionHeading id="academy-title">Academy</SectionHeading>
          </div>
          <div className="academy-grid">
            <article className="degree-card">
              <span className="type-label">{academy.period}</span>
              <div>
                <p className="degree-school">KMUTT</p>
                <h3>{academy.program}</h3>
                <p>{academy.university}</p>
              </div>
            </article>
            <div className="academy-projects">
              {academy.projects.map((project) => (
                <article key={project.title}>
                  <p className="type-label">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="activity" aria-labelledby="activity-title">
          <div className="section-intro">
            <SectionHeading id="activity-title">Activity</SectionHeading>
          </div>
          {activityGroups.map((group) => (
            <div className="activity-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className={`album-grid${group.albums.length === 2 ? " album-grid-wide" : ""}`}>
                {group.albums.map((album) => <ActivityAlbumCard key={album.title} album={album} wide={group.albums.length === 2} />)}
              </div>
            </div>
          ))}
        </section>

        <section className="portfolio-section" id="skills" aria-labelledby="skills-title">
          <div className="section-intro">
            <SectionHeading id="skills-title">Tech stack</SectionHeading>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div>
            <SectionHeading id="contact-title">Let’s talk</SectionHeading>
            <p>Have a project or an opportunity in mind?</p>
          </div>
          <div className="contact-actions">
            <a className="button button-lime" href={`mailto:${contact.email}`}>Email me <Arrow diagonal /></a>
            <div className="email-address">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <CopyEmail email={contact.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-width footer">
        <span>{contact.name}</span>
        <div className="social-links">
          <a href={contact.github}>GitHub <Arrow diagonal /></a>
          <a href={contact.linkedin}>LinkedIn <Arrow diagonal /></a>
          <a href={contact.instagram}>Instagram <Arrow diagonal /></a>
        </div>
        <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
