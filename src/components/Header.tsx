import { useEffect, useState } from "react";
import { profile } from "../data/profile";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3 text-sm font-medium tracking-tight">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-ink font-serif text-base text-paper italic">
            A
          </span>
          <span>{profile.shortName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link-underline text-sm text-muted transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <a href={profile.resume} target="_blank" rel="noopener" className="btn-ghost !px-4 !py-1.5 text-[13px]">
          Résumé
        </a>
      </div>
    </header>
  );
}
