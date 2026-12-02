import { education, certificates, toolbox, languages } from "@/lib/content";
import Reveal from "./Reveal";

export default function Learning() {
  return (
    <>
      <section className="section" id="learning">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Learning</span>
            <h2 className="h2">Study, one step at a time</h2>
          </Reveal>
          <div className="learn-grid">
            <Reveal>
              <h3 className="sub-h">Education</h3>
              <ul className="learn-list">
                {education.map((e) => (
                  <li key={e.title}>
                    <div>
                      <h3>{e.title}</h3>
                      <div className="org">{e.org}</div>
                    </div>
                    <span className="when">{e.years}</span>
                    {e.note && <span className="note">{e.note}</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="sub-h">Certificates</h3>
              <ul className="learn-list">
                {certificates.map((c) => (
                  <li key={c.title}>
                    <div>
                      <h3>{c.title}</h3>
                      <div className="org">{c.org}</div>
                    </div>
                    <span className="when">{c.years ?? ""}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="toolbox">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow">Toolbox</span>
            <h2 className="h2">What I build with</h2>
          </Reveal>
          <div className="tool-grid">
            <Reveal>
              <dl className="tool-rows">
                {toolbox.map((t) => (
                  <div className="tool-row" key={t.group}>
                    <dt>{t.group}</dt>
                    <dd>
                      {t.items.map((it) => (
                        <span className="chip" key={it}>{it}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.05}>
              <h3 className="sub-h">Languages I speak</h3>
              <ul className="speak">
                {languages.map((l) => (
                  <li key={l.name}>
                    {l.name}
                    <span>{l.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
