"use client";

import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { ArrowUpRight, Send } from "lucide-react";
import { profile } from "@/lib/content";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const form = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    setStatus("sending");
    emailjs
      .sendForm("service_dq5l9at", "template_m8jdwp7", form.current, "PCBhIP4lY0EsFBR7A")
      .then(
        () => {
          setStatus("sent");
          form.current?.reset();
        },
        () => setStatus("error"),
      );
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Contact</span>
            <h2 className="h2">Say hello</h2>
            <p className="lede">
              Scholarship committee, a team that&apos;s hiring, or someone from home — I read every message.
            </p>
          </div>
          <a className="mail link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <ul className="social">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span>{s.handle}</span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <form ref={form} onSubmit={onSubmit} className="form">
            <input type="hidden" name="to_name" value="Saihanhtet" />
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" required />
            </div>
            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending" : "Send message"} <Send />
            </button>
            {status === "sent" && <p className="form-status" role="status">Thank you — your message is on its way.</p>}
            {status === "error" && (
              <p className="form-status err" role="alert">
                That didn&apos;t send. Please email me directly instead.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
