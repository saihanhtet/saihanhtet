import Image from "next/image";
import { ArrowDown } from "lucide-react";
import NowPlaying from "@/components/spotify/NowPlaying";
import { facts } from "@/lib/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="hello">
              <span className="mm" lang="my">မင်္ဂလာပါ</span>
              <span className="eyebrow">mingalaba · hello</span>
            </p>
            <h1 className="h1">
              A developer from <em>Myanmar</em>, building software with care
            </h1>
            <p className="hero-sub">
              I&apos;m Sai Han Htet — friends call me Ivan. I started coding in Yangon at 13, taught
              computer science before I was 18, and today I&apos;m a software engineer at DataSea, working from
              Bangkok.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#story">
                Read my story <ArrowDown />
              </a>
              <a className="btn btn-secondary" href="#projects">See projects</a>
            </div>
          </div>

          <div className="hero-photo">
            <figure className="polaroid" style={{ margin: 0 }}>
              <Image
                src="/photos/hero.jpg"
                alt="Sai Han Htet in a white polo shirt at an outdoor cafe under string lights at dusk"
                width={800}
                height={800}
                priority
                sizes="(max-width: 960px) 380px, 420px"
              />
              <figcaption>
                <span>Sai Han Htet · Ivan</span>
                <span>Software engineer</span>
              </figcaption>
            </figure>
            <div className="hero-np">
              <NowPlaying />
            </div>
          </div>
        </div>

        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
