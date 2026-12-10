import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { profile } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "Résumé (PDF)", href: profile.resume },
  ];

  return (
    <footer id="contact" className="border-t border-line">
      <div className="container-page py-24 md:py-32">
        <p className="reveal eyebrow">
          <span className="text-accent">04</span>
          <span className="mx-2">/</span>Contact
        </p>
        <h2 className="reveal mt-8 max-w-4xl text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-6xl">
          Hiring for AI engineering? <em className="font-serif font-normal tracking-normal text-muted italic">Let's talk.</em>
        </h2>
        <p className="reveal mt-6 max-w-xl leading-relaxed text-muted">
          I'm open to full-time AI and LLM engineering roles worldwide, remote or on-site, and I'm happy to relocate. I usually reply within
          one business day.
        </p>

        <div className="reveal mt-12 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary text-base">
            {profile.email} <FiArrowUpRight aria-hidden />
          </a>
          <button type="button" onClick={copyEmail} className="btn-ghost" aria-live="polite">
            {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <ul className="reveal mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {links.map((l) => (
            <li key={l.label} className="border-b border-line sm:border-b-0">
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-6 pr-4 text-lg transition-colors hover:text-accent"
              >
                {l.label}
                <FiArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col justify-between gap-3 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            {profile.location} · {profile.timezone}
          </p>
        </div>
      </div>
    </footer>
  );
}
