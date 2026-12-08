import Image from "next/image";
import portrait from "@/assets/kongphob.png";
import { CopyEmail } from "@/components/copy-email";
import { StackView } from "@/components/stack-view";
import { contact, projects, skills } from "@/data/information";

const navigation = [
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Stack", href: "#skills" },
];

const featuredTools = ["Next.js", "React", "TypeScript", "Vue.js", "Spring Boot", "Docker"];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "↓"}</span>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="site-width header-inner">
          <a className="brand" href="#top" aria-label="Kongphob Kongsan, home">
            <span className="brand-mark" aria-hidden="true">K<span>.</span></span>
            <span className="brand-name">Kongphob<span> Kongsan</span></span>
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(({ name, href }) => <a key={href} href={href}>{name}</a>)}
          </nav>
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
            <p className="type-label hero-location">Bangkok, Thailand</p>
          </div>
          <StackView />
        </section>

        <div className="tools-bar">
          <div className="type-label tools-label">In my toolkit</div>
          <ul>{featuredTools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </div>

        <section className="work section-padding" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Selected work<span>.</span></h2>
            <p>Web applications and engineering projects.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project" key={project.slug}>
                <div className={`project-image project-image--${project.slug}`}>
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(max-width: 720px) 92vw, (max-width: 1320px) 45vw, 620px"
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

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-image">
            <Image src={portrait} alt="Kongphob Kongsan" fill sizes="(max-width: 640px) 92vw, 430px" />
          </div>
          <div className="about-copy">
            <h2 id="about-title">About me<span>.</span></h2>
            <p>I’m Kongphob, an Information Technology student at King Mongkut’s University of Technology Thonburi (KMUTT) in Bangkok.</p>
            <p>My projects cover frontend development, APIs, and deployment. I enjoy building the parts that connect an interface to the services and hardware behind it.</p>
          </div>
        </section>

        <section className="section-padding skills" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Tech stack<span>.</span></h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">Let’s talk<span>.</span></h2>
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
        <a className="back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
