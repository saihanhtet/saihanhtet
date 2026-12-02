import { work } from "@/lib/content";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Work</span>
          <h2 className="h2">Where I&apos;ve worked and helped</h2>
        </Reveal>
        <Reveal>
          <ol className="rows">
            {work.map((w) => (
              <li className="row" key={w.role + w.org}>
                <span className="when">{w.years}</span>
                <div>
                  <h3>{w.role}</h3>
                  <div className="org">{w.org}</div>
                  <div className="where">{w.where}</div>
                </div>
                <p>{w.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
