"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/#hero", id: "hero" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Showcase", href: "/#showcase", id: "showcase" },
  { label: "Reviews", href: "/#reviews", id: "reviews" },
  { label: "Plans", href: "/#plans", id: "plans" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

const SCROLL_OFFSET = 80;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [flashingSection, setFlashingSection] = useState<string | null>(null);
  const flashTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((section) => observer.observe(section!));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (window.__lenis) {
      const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.__lenis.scrollTo(y, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleNavClick = useCallback(
    (id: string) => {
      if (flashTimerRef.current) {
        clearTimeout(flashTimerRef.current);
      }
      if (activeSection === id) {
        setFlashingSection(id);
        flashTimerRef.current = setTimeout(() => {
          setFlashingSection(null);
        }, 200);
      } else {
        setFlashingSection(null);
      }
      setActiveSection(id);
      setMobileOpen(false);
      scrollToSection(id);
    },
    [activeSection, scrollToSection]
  );

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) {
        clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto mt-4 max-w-container-max flex items-center justify-between h-16 px-gutter py-unit bg-surface/60 backdrop-blur-xl rounded-full border border-white/10 mx-4 md:mx-auto">
        <Link
          href="/"
          className="font-display-lg text-body-lg font-bold tracking-tighter text-on-surface transition-colors duration-200 ease-out hover-fine"
        >
          VS Creation Events
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.id)}
              className="relative font-label-caps text-label-caps text-on-surface-variant transition-colors duration-200 ease-out hover:text-secondary py-1 cursor-pointer"
            >
              {link.label}
              {activeSection === link.id && (
                <div
                  className={`absolute -bottom-1 left-0 right-0 h-[3px] rounded-full transition-colors duration-200 ease-out ${
                    flashingSection === link.id
                      ? "bg-error"
                      : "bg-secondary"
                  }`}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick("contact")}
            className="bg-secondary text-on-secondary px-6 py-2 rounded-lg font-label-caps text-label-caps transition-[transform,box-shadow] duration-200 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(255,183,124,0.3)] active:scale-[0.97] cursor-pointer"
          >
            Book Event
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-on-surface transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-on-surface transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mx-4 mt-2 bg-surface-container rounded-xl border border-white/10 backdrop-blur-xl p-6 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left font-label-caps text-label-caps transition-colors duration-200 ease-out relative pl-4 cursor-pointer ${
                activeSection === link.id
                  ? "text-secondary"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              {activeSection === link.id && (
                <div
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full transition-colors duration-200 ease-out ${
                    flashingSection === link.id
                      ? "bg-error"
                      : "bg-secondary"
                  }`}
                />
              )}
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("contact")}
            className="w-full bg-secondary text-on-secondary py-3 rounded-lg font-label-caps text-label-caps transition-[transform,box-shadow] duration-200 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(255,183,124,0.3)] active:scale-[0.97] cursor-pointer"
          >
            Book Event
          </button>
        </div>
      )}
    </header>
  );
}
