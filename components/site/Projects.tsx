import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects, profile, shipped } from "@/lib/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Projects</span>
          <h2 className="h2">Things I built because someone needed them</h2>
          <p className="lede">Live products from my jobs, and tools I built on my own — often for my family or for people like me.</p>
        </Reveal>

        <div className="sub-section">
          <h3>Shipped at work</h3>
          <span>Live sites, built with my teams</span>
        </div>
        <div className="shipped">
          {shipped.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.05} className={`ship${i === 0 ? " lead" : ""}`}>
              <a className="browser" href={w.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${w.name}`}>
                <div className="browser-bar">
                  <span>{new URL(w.href).hostname.replace(/^www\./, "")}</span>
                </div>
                <Image src={w.image} alt={`${w.name} homepage`} width={1600} height={1000} sizes="(max-width: 960px) 100vw, 640px" />
              </a>
              <div className="ship-text">
                <div className="ship-top">
                  <h3>{w.name}</h3>
                </div>
                <span className="role">{w.role}</span>
                <p>{w.what}</p>
                <div className="foot">
                  <span className="stack">{w.stack.join(" · ")}</span>
                  <a className="go" href={w.href} target="_blank" rel="noopener noreferrer">
                    Visit <ArrowUpRight />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="sub-section">
          <h3>On my own</h3>
          <span>Side projects and tools</span>
        </div>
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
