import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import portrait from "../assets/portrait.jpg";
import { metrics, profile } from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="pt-28 sm:pt-36">
      <div className="container-page">
        <div className="reveal flex flex-wrap items-center gap-x-6 gap-y-2">
          <p className="flex items-center gap-2.5 text-sm text-muted">
            <span className="status-dot h-2 w-2 rounded-full bg-ok" aria-hidden />
            {profile.availability}
          </p>
          <p className="eyebrow">
            {profile.location} · {profile.timezone}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <h1 className="reveal text-[2.6rem] leading-[1.02] font-medium tracking-[-0.035em] text-balance sm:text-6xl md:col-span-9 lg:text-[5.25rem]">
            I build LLM systems that are <em className="font-serif font-normal tracking-normal italic">measurably</em> reliable
            in production.
          </h1>

          <figure className="reveal hidden md:col-span-3 md:block">
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              width={800}
              height={1000}
              className="aspect-[4/5] w-full rounded-md object-cover object-center grayscale transition duration-500 hover:grayscale-0"
            />
          </figure>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="reveal md:col-span-3">
            <p className="text-sm font-medium">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.role}</p>
          </div>
          <div className="reveal md:col-span-6">
            <p className="text-lg leading-relaxed text-pretty text-muted">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                Selected work <FiArrowDownRight aria-hidden />
              </a>
              <a href={profile.resume} target="_blank" rel="noopener" className="btn-ghost">
                Download résumé <FiArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
          <div className="reveal text-sm md:col-span-3 md:text-right">
            <p className="eyebrow mb-2">Focus</p>
            <p className="leading-relaxed text-muted">{profile.focus}</p>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-line md:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`reveal py-8 pr-6 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${
                i >= 2 ? "border-t border-line md:border-t-0" : ""
              } ${i === 2 ? "md:pl-6 md:border-l" : ""}`}
            >
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block text-2xl font-medium tracking-tight sm:text-3xl">{m.value}</span>
                <span className="mt-2 block text-sm leading-snug text-muted">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
