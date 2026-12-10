import { useEffect } from "react";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Expertise from "./components/Expertise";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";

/** Fades elements marked `.reveal` in as they enter the viewport. */
function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    // Content is visible by default; only hide it once we know we can reveal it.
    document.documentElement.classList.add("js-reveal");
    const els = [...document.querySelectorAll<HTMLElement>(".reveal")];
    els
      .filter((el) => el.getBoundingClientRect().top < window.innerHeight)
      .forEach((el) => el.classList.add("is-visible"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.filter((el) => !el.classList.contains("is-visible")).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Expertise />
      </main>
      <Contact />
    </>
  );
}
