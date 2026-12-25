import { Career } from "@/components/Career";
import { ClaimField } from "@/components/ClaimField";
import { CopyEmail } from "@/components/CopyEmail";
import { EvidenceRun } from "@/components/EvidenceRun";
import { GuardLoop } from "@/components/GuardLoop";
import { Header } from "@/components/Header";
import { Impact } from "@/components/Impact";
import { McpDemo } from "@/components/McpDemo";
import { PlatformStory } from "@/components/PlatformStory";
import { Redactor } from "@/components/Redactor";
import { RouterDemo } from "@/components/RouterDemo";
import { Skills } from "@/components/Skills";
import { certifications, education } from "@/content/background";
import { profile } from "@/content/profile";
import { bear, cloud, codeguard, moreCode } from "@/content/projects";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: profile.site,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "CyberCube Services Pvt. Ltd." },
  sameAs: [profile.linkedin, profile.github, profile.blog],
};

const headline = ["I build LLM agents", "that have to show", "their evidence."];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header name={profile.name} blog={profile.blog} />

      <main id="main">
        <div id="top" className="hero">
          <ClaimField />
          <div className="wrap hero-grid">
            <div className="intro">
              <h1>
                {headline.map((line, i) => (
                  <span className="line" key={line}><span style={{ "--i": i } as React.CSSProperties}>{line} </span></span>
                ))}
              </h1>
              <p>
                I’m Vivek, a senior software engineer at CyberCube in New Delhi. Three years in software, the last year and
                a half on production agents, retrieval and the guardrails around them.
              </p>
              <div className="actions">
                <a className="button" href={profile.resume} download>Download resume (PDF)</a>
                <a className="button quiet" href={`mailto:${profile.email}`}>Email me</a>
              </div>
              <p className="elsewhere">
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.github}>GitHub</a>
                <a href={profile.blog}>Blog</a>
              </p>
            </div>
            <EvidenceRun />
          </div>
        </div>

        <section className="band-pale" aria-labelledby="impact-title">
          <div className="wrap section">
            <h2 id="impact-title">What my work cut</h2>
            <p className="lead">Each full bar is how things were before. The solid part is what’s left.</p>
            <Impact />
          </div>
        </section>

        <section id="platform" className="wrap section" aria-labelledby="platform-title">
          <h2 id="platform-title">Inside the platform I build at CyberCube</h2>
          <p className="lead">
            It scans AWS accounts, checks resources against compliance rules, and lets security teams ask questions in plain
            language. Scroll to follow my part of it, in a simplified view.
          </p>
          <PlatformStory />
        </section>

        <section className="band-deep" aria-labelledby="redact-title">
          <div className="wrap section">
            <h2 id="redact-title">Try to leak a secret</h2>
            <p className="lead">
              Edit the text. This is a small guardrail I wrote for this page, in the spirit of the one at work. It runs in
              your browser and sends nothing.
            </p>
            <Redactor />
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <div className="wrap section projects-head"><h2 id="projects-title">Projects</h2></div>
          <article className="project band-deep">
            <div className="wrap project-grid">
              <div className="project-text">
                <h3>{cloud.name}</h3>
                <p className="project-owner">{cloud.owner}</p>
                <p className="project-summary">{cloud.summary}</p>
                <p>{cloud.detail}</p>
                <dl className="results">
                  {cloud.results.map((r) => <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>)}
                </dl>
                <p className="stack">{cloud.stack.join(", ")}</p>
                <p><a href="#platform">See how the platform fits together</a></p>
              </div>
              <McpDemo />
            </div>
          </article>
          <article className="project band-pale">
            <div className="wrap project-grid">
              <div className="project-text">
                <h3>{codeguard.name}</h3>
                <p className="project-summary">{codeguard.summary}</p>
                <p>{codeguard.detail}</p>
                <dl className="results">
                  {codeguard.results.map((r) => <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>)}
                </dl>
                <p className="stack">{codeguard.stack.join(", ")}</p>
              </div>
              <GuardLoop />
            </div>
          </article>
          <article className="project">
            <div className="wrap project-grid flip">
              <div className="project-text">
                <h3>{bear.name}</h3>
                <p className="project-summary">{bear.summary}</p>
                <p>{bear.detail}</p>
                <p className="stack">{bear.stack.join(", ")}</p>
                <div className="actions">
                  <a className="button" href={bear.demo}>Open the live demo</a>
                  <a className="button quiet" href={bear.code}>Read the code</a>
                </div>
              </div>
              <RouterDemo />
            </div>
          </article>
          <div className="wrap">
            <h3 className="more-title">More code</h3>
            <ul className="more">
              {moreCode.map((m) => (
                <li key={m.href}><a href={m.href}><strong>{m.name}</strong><span>{m.text}</span></a></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="career" className="wrap section" aria-labelledby="career-title">
          <h2 id="career-title">Career</h2>
          <Career />
        </section>

        <section id="skills" className="band-pale skills-band" aria-labelledby="skills-title">
          <div className="wrap section">
            <h2 id="skills-title">Skills</h2>
            <Skills />
            <div className="background">
              <div>
                <h3>Education</h3>
                <ul>{education.map((e) => <li key={e.name}><strong>{e.name}</strong><span>{e.place}</span></li>)}</ul>
              </div>
              <div>
                <h3>Certifications</h3>
                <ul>
                  {certifications.map((c) => (
                    <li key={c.name}>
                      <strong>{c.name}</strong>
                      <span>{c.place}{c.href && <>. <a href={c.href}>Verify certificate</a></>}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="band-deep contact">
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
            <a href={profile.blog}>Blog</a>
          </p>
        </div>
      </footer>
    </>
  );
}
