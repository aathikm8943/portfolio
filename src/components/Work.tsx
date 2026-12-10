import { FiArrowUpRight } from "react-icons/fi";
import { archive, featured } from "../data/profile";
import Section from "./Section";

export default function Work() {
  return (
    <Section id="work" index="01" label="Selected work" title="Evaluation platforms, agentic copilots and LLM infrastructure built for real users.">
      <div className="space-y-6">
        {featured.map((p, i) => (
          <article key={p.title} className="reveal group rounded-xl border border-line bg-surface/50 p-6 transition-colors hover:border-ink/30 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> — {p.kind}
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight sm:text-3xl">{p.title}</h3>
              </div>
              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title}: ${p.link.label}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                >
                  <FiArrowUpRight aria-hidden className="text-lg" />
                </a>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <p className="leading-relaxed text-pretty text-muted">{p.summary}</p>
              <ul className="space-y-2.5 text-sm">
                {p.outcomes.map((o) => (
                  <li key={o} className="flex gap-3">
                    <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {p.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              {p.link ? (
                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
                  {p.link.label}
                </a>
              ) : (
                p.note && <p className="text-sm text-muted">{p.note}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20">
        <h3 className="reveal eyebrow mb-6">More on GitHub</h3>
        <ul className="border-t border-line">
          {archive.map((a) => (
            <li key={a.title} className="reveal border-b border-line">
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-12 items-center gap-4 py-5 transition-colors hover:text-accent"
              >
                <span className="col-span-12 font-medium sm:col-span-5">{a.title}</span>
                <span className="col-span-5 text-sm text-muted sm:col-span-2">{a.area}</span>
                <span className="col-span-6 text-sm text-muted sm:col-span-4">{a.stack}</span>
                <FiArrowUpRight aria-hidden className="col-span-1 justify-self-end transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
