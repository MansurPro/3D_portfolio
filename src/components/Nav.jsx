import { useEffect, useState } from "react";
import { profile } from "../constants";
import { Download } from "./Icons";

const links = [
  ["research", "Research"],
  ["log", "Log"],
  ["rigs", "Rigs"],
  ["contact", "Contact"],
];

const Nav = () => {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-[background-color,border-color] duration-300 ${
        solid ? "border-b border-ink/15 bg-ground/95" : "border-b border-transparent"
      }`}
    >
      <nav className="flex h-14 items-center gap-6 px-5 sm:px-8 lg:pl-[176px] lg:pr-9" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 font-extrabold tracking-tight [font-stretch:112%]">
          <img src="/favicon.svg" alt="" className="size-5" />
          {profile.name}
        </a>
        <ul className="ml-auto hidden items-center gap-7 text-[15px] font-medium md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="link-rule">{label}</a>
            </li>
          ))}
        </ul>
        <a
          href={profile.cv}
          download
          className="ml-auto inline-flex h-9 items-center gap-2 border border-ink px-3.5 text-[14px] font-semibold transition-colors hover:bg-ink hover:text-ground md:ml-0"
        >
          <Download className="size-4" /> CV
        </a>
      </nav>
    </header>
  );
};
export default Nav;
