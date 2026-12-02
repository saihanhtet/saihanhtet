import { bio } from "@/lib/content";
import CopyBio from "./CopyBio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">About</span>
          <h2 className="h2">The short version</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="bio">
            <p>{bio.short}</p>
            <p>{bio.long}</p>
            <div className="bio-foot">
              <span className="eyebrow">Free to use in programmes and introductions</span>
              <CopyBio text={`${bio.short} ${bio.long}`} />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <ol className="values">
              {bio.values.map((v, i) => (
                <li key={v.title}>
                  <span className="n">0{i + 1}</span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
