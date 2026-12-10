import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  label: string;
  title?: ReactNode;
  children: ReactNode;
};

/** Shared section shell: a sticky index label on the left and content on a 12-column grid. */
export default function Section({ id, index, label, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="border-t border-line">
      <div className="container-page grid grid-cols-1 gap-8 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="md:col-span-3">
          <p id={`${id}-label`} className="eyebrow md:sticky md:top-24">
            <span className="text-accent">{index}</span>
            <span className="mx-2">/</span>
            {label}
          </p>
        </div>
        <div className="md:col-span-9">
          {title && (
            <h2 className="reveal mb-12 max-w-3xl text-3xl leading-[1.1] font-medium tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
