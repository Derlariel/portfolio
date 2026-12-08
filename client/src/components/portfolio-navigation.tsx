"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Experience", id: "experience" },
  { label: "Work", id: "projects" },
  { label: "Academy", id: "academy" },
  { label: "Activity", id: "activity" },
];

export function PortfolioNavigation() {
  const [current, setCurrent] = useState<string | undefined>();

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const header = document.querySelector(".site-header");
    let frame = 0;

    function update() {
      frame = 0;
      const line = (header?.getBoundingClientRect().height ?? 0) + 36;
      const section = sections.find((item) => {
        const { top, bottom } = item.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      setCurrent(section?.id);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {links.map(({ label, id }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
