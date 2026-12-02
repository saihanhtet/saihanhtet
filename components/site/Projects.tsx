import { ArrowUpRight } from "lucide-react";
import { projects, profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Projects</span>
          <h2 className="h2">Things I built because someone needed them</h2>
          <p className="lede">Each one started with a real problem — often my own, or my family&apos;s.</p>
        </Reveal>
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i, 5) * 0.05} className={`project${p.featured ? " featured" : ""}`}>
              <div className="project-top">
                <h3>{p.name}</h3>
                <span className="year">{p.year}</span>
              </div>
              <p className="why">{p.why}</p>
              <p className="what">{p.what}</p>
              <div className="foot">
                <span className="stack">{p.stack.join(" · ")}</span>
                {p.href ? (
                  <a className="go" href={p.href} target="_blank" rel="noopener noreferrer">
                    Code <ArrowUpRight />
                  </a>
                ) : (
                  <span className="private">Private repo</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="more">
          More experiments, school projects and templates live on{" "}
          <a className="link" href={profile.socials[0].href} target="_blank" rel="noopener noreferrer">GitHub</a>.
        </p>
      </div>
    </section>
  );
}
