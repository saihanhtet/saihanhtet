"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet";

const links = [
  { label: "Story", href: "#story" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Learning", href: "#learning" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = mounted && resolvedTheme === "dark";

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap header-inner">
        <a href="#top" className="brand" aria-label="Sai Han Htet, back to top">
          <img src="/icon.png" alt="" width={28} height={28} />
          Sai Han Htet
        </a>

        <nav aria-label="Main">
          <ul className="nav">
            {links.map((l) => (
              <li key={l.href}>
                <a className="nav-link" href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {mounted ? (dark ? <Sun /> : <Moon />) : <span style={{ width: 16, height: 16 }} />}
          </button>
          <a className="btn btn-primary btn-sm" href="#contact">Say hello</a>
          <Sheet>
            <SheetTrigger asChild>
              <button type="button" className="icon-btn menu-btn" aria-label="Open menu">
                <Menu />
              </button>
            </SheetTrigger>
            <SheetContent side="top" className="site-sheet">
              <SheetTitle className="eyebrow">Menu</SheetTitle>
              <nav className="sheet-nav" aria-label="Mobile">
                {[...links, { label: "Contact", href: "#contact" }].map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
