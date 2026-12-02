import Image from "next/image";
import { chapters, next } from "@/lib/content";
import BoardingPass from "./BoardingPass";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section className="section" id="story">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">My story</span>
          <h2 className="h2">From a bedroom in Yangon to a desk in Bangkok</h2>
          <p className="lede">Five chapters so far. Each one taught me something I still use every day.</p>
        </Reveal>

        <div className="journey">
          {chapters.map((c) => (
            <article className="chapter" key={c.id} id={`ch-${c.id}`}>
              <div className="chapter-meta">
                <span className="stamp">
                  <b>Ch. {c.no}</b>
                  {c.place}
                </span>
                <span className="years">{c.years}</span>
              </div>

              <Reveal>
                <h3>{c.title}</h3>
                {c.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                {c.highlights && (
                  <div className="grades">
                    {c.highlights.map((h) => (
                      <div className="grade" key={h.label}>
                        <b>{h.value}</b>
                        <span>{h.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {c.boardingPass && <BoardingPass />}

                {c.photos && (
                  <div className={`photos photos-${c.photos.length}`}>
                    {c.photos.map((ph) => (
                      <figure className="snap" key={ph.src} style={{ ["--ar" as string]: `${ph.w} / ${ph.h}` }}>
                        <Image
                          src={ph.src}
                          alt={ph.alt}
                          width={ph.w}
                          height={ph.h}
                          sizes="(max-width: 600px) 50vw, 360px"
                        />
                        <figcaption>{ph.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </Reveal>
            </article>
          ))}

          <article className="next-card">
            <div className="chapter-meta">
              <span className="stamp">
                <b>Ch. 06</b>
                Not yet written
              </span>
              <span className="years">2027 →</span>
            </div>
            <Reveal className="body">
              <h3>{next.title}</h3>
              <p>{next.body}</p>
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  );
}
