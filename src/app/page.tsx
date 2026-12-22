import { CopyEmail } from "@/components/CopyEmail";
import { EvidenceCheck } from "@/components/EvidenceCheck";
import { certifications, education, skills } from "@/content/background";
import { profile } from "@/content/profile";
import { moreCode, projects } from "@/content/projects";
import { cybercube, jio } from "@/content/work";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: profile.site,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "CyberCube Services Pvt. Ltd." },
  sameAs: [profile.linkedin, profile.github],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="top">
        <div className="wrap">
          <a className="name" href="#main">{profile.name}</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#background">Background</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="hero">
          <div className="wrap hero-grid">
            <div className="intro">
              <h1>I build LLM agents that have to show their evidence.</h1>
              <p>
                I’m Vivek, a senior software engineer at CyberCube in New Delhi, working on AI for cloud security. Three
                years in software, the last year and a half on production agents, retrieval and the guardrails around them.
              </p>
              <div className="actions">
                <a className="button" href={profile.resume} download>Download resume (PDF)</a>
                <a className="button quiet" href={`mailto:${profile.email}`}>Email me</a>
              </div>
              <p className="elsewhere">
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.github}>GitHub</a>
              </p>
            </div>
            <EvidenceCheck />
          </div>
        </div>

        <section id="work" className="wrap section" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>
          <article>
            <div className="job">
              <h3>CyberCube Services</h3>
              <ul className="roles">
                <li><strong>Senior Software Engineer (AI Engineering)</strong> <span>April 2026 to present</span></li>
                <li><strong>Software Engineer</strong> <span>June 2025 to April 2026</span></li>
              </ul>
              <p>
                Core engineer on an AI-driven cloud security and compliance platform. It scans AWS accounts, checks
                resources against compliance rules, and lets security teams ask questions about the results in plain language.
              </p>
            </div>
            <ul className="ledger">
              {cybercube.map((w) => (
                <li key={w.name}>
                  <h4>{w.name}</h4>
                  <p>{w.built}</p>
                  <p className="result">{w.result}</p>
                </li>
              ))}
            </ul>
          </article>

          <div className="earlier">
            <article>
              <h3>Jio Platforms</h3>
              <ul className="roles">
                <li><strong>Software Developer (SDE-1)</strong> <span>January 2024 to May 2025</span></li>
              </ul>
              <ul className="points">{jio.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
            <article>
              <h3>Coding Ninjas</h3>
              <ul className="roles">
                <li><strong>Teaching Assistant</strong> <span>October to December 2023</span></li>
              </ul>
              <ul className="points"><li>Mentored students in Python, data structures and algorithms, and reviewed their code.</li></ul>
            </article>
          </div>
        </section>

        <section id="projects" className="wrap section" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div>
                <h3>{p.name}</h3>
                <p className="summary">{p.summary}</p>
                {p.links.length > 0 && (
                  <p className="links">
                    {p.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
                  </p>
                )}
              </div>
              <div>
                <p>{p.how}</p>
                <h4>{p.decision.title}</h4>
                <p>{p.decision.text}</p>
                <p className="stack">{p.stack.join(", ")}</p>
              </div>
            </article>
          ))}
          <h3 className="more-title">Smaller pieces</h3>
          <ul className="more">
            {moreCode.map((m) => (
              <li key={m.href}><a href={m.href}>{m.name}</a><p>{m.text}</p></li>
            ))}
          </ul>
        </section>

        <section id="background" className="wrap section" aria-labelledby="background-title">
          <h2 id="background-title">Background</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}><dt>{s.area}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
          <div className="earlier">
            <div>
              <h3>Education</h3>
              <ul className="plain">
                {education.map((e) => <li key={e.name}><strong>{e.name}</strong><span>{e.place}</span></li>)}
              </ul>
            </div>
            <div>
              <h3>Certifications</h3>
              <ul className="plain">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span>{c.place}{c.href && <>. <a href={c.href}>Verify certificate</a></>}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Hiring for an AI engineering role?</h2>
          <p>Email is the quickest way to reach me.</p>
          <a className="big-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="actions">
            <CopyEmail email={profile.email} />
            <a className="button quiet" href={profile.resume} download>Download resume (PDF)</a>
          </div>
          <p className="elsewhere">
            <a href={profile.phone.href}>{profile.phone.label}</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
}
