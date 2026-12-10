import { certifications, education, expertise } from "../data/profile";
import Section from "./Section";

export default function Expertise() {
  return (
    <Section id="expertise" index="03" label="Expertise" title="From retrieval and agents to evaluation, safety and serving.">
      <dl className="divide-y divide-line border-y border-line">
        {expertise.map((group) => (
          <div key={group.area} className="reveal grid grid-cols-1 gap-3 py-6 sm:grid-cols-9 sm:gap-6">
            <dt className="text-sm font-medium sm:col-span-3">{group.area}</dt>
            <dd className="text-sm leading-relaxed text-muted sm:col-span-6">{group.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="reveal">
          <h3 className="eyebrow mb-6">Education</h3>
          <p className="font-medium">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">{education.school}</p>
          <p className="mt-3 font-mono text-xs text-muted">
            {education.period} · {education.detail}
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
            My biomedical engineering background is why I'm comfortable working with life-science data, where accuracy, traceability and
            compliance matter as much as model quality.
          </p>
        </div>
        <div className="reveal">
          <h3 className="eyebrow mb-6">Certifications</h3>
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-6 py-4">
                <span>
                  <span className="block text-sm font-medium">{c.name}</span>
                  <span className="text-sm text-muted">{c.issuer}</span>
                </span>
                <span className="font-mono text-xs text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
