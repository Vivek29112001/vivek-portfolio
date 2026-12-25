"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "platform", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "career", label: "Career" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Header({ name, blog }: { name: string; blog: string }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="header">
      <a className="header-name" href="#top">{name}</a>
      <nav aria-label="Main">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>{l.label}</a>
        ))}
        <a href={blog}>Blog</a>
      </nav>
      <span className="header-progress" aria-hidden="true" />
    </header>
  );
}
