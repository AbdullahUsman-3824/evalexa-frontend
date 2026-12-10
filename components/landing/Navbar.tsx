"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Jobs", href: "/jobs" },
  { name: "Companies", href: "/companies" },
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // rAF-throttled scroll listener + passive so it never blocks the scroll thread
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 animate-nav-drop transition-[background-color,box-shadow] duration-300 ${
        isScrolled ? "bg-midnight/95 backdrop-blur-md shadow-lg" : "bg-midnight"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-1 font-display text-2xl font-bold"
          >
            <span className="text-white">Hyr</span>
            <span className="text-cyan">vanta</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-secondary font-medium transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-secondary font-medium transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </Link>
              ),
            )}
          </div>

          {/* Desktop CTAs — hover/tap via Tailwind (compositor-accelerated) */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center px-6 py-2.5 text-white font-medium rounded-lg hover:text-primary hover:scale-105 active:scale-95 transition-[color,transform] duration-200"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center px-6 py-2.5 bg-primary text-midnight font-medium rounded-lg hover:bg-primary/90 hover:scale-105 active:scale-95 transition-[background-color,transform] duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            className="md:hidden p-2 text-white hover:text-primary transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu — grid-rows trick, no height animation, no AnimatePresence */}
      <div
        id="mobile-menu"
        className={`md:hidden grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ${
          isMobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
        inert={
          !isMobileMenuOpen
        } /* React 19 / Next 15. React 18: {...(!isMobileMenuOpen && { inert: "" })} */
      >
        <div className="min-h-0 bg-navy border-t border-slate/20">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 font-medium text-secondary transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 font-medium text-secondary transition-colors duration-200 hover:text-white"
                >
                  {link.name}
                </Link>
              ),
            )}
            <div className="flex gap-3 pt-2">
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 text-center bg-slate/10 text-white font-medium py-3 rounded-lg hover:bg-slate/20 transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 text-center bg-primary text-white font-medium py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
