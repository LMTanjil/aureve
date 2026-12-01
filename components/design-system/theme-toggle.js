"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

/** Previews light/dark by setting data-theme on <html>. Not persisted; resets on unmount. */
export function ThemeToggle() {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    return () => root.removeAttribute("data-theme");
  }, [theme]);

  return (
    <div role="group" aria-label="Theme" className="flex gap-1">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={theme === o.value}
          onClick={() => setTheme(o.value)}
          className="chip"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
