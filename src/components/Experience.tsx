import { experience } from "../data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Three years of shipping AI into regulated, high-stakes environments.">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((role) => (
          <li key={role.company} className="reveal grid grid-cols-1 gap-6 py-10 lg:grid-cols-9">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs text-muted">{role.period}</p>
              <h3 className="mt-3 text-xl font-medium tracking-tight">{role.company}</h3>
              <p className="mt-1 text-sm">{role.title}</p>
              <p className="mt-1 text-sm text-muted">
                {role.context} · {role.location}
              </p>
            </div>
            <ul className="space-y-4 lg:col-span-6">
              {role.points.map((point) => (
                <li key={point} className="relative pl-5 leading-relaxed text-pretty text-muted">
                  <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
