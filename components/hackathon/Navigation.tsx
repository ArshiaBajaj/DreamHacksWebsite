"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, APPLICATION_FORM_URL } from "./site-data";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-3 sm:px-5 pr-[72px] sm:pr-[88px] md:pr-[100px]">
      <div
        className={`nav-pill max-w-5xl mx-auto h-14 sm:h-16 px-3 sm:px-5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "shadow-[0_12px_40px_rgba(0,90,140,0.16)]" : ""
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 group shrink-0 pl-1">
          <Image
            src="/dreamhacks-logo.png"
            alt=""
            width={32}
            height={32}
            className="rounded-xl ring-1 ring-adventure-ocean/10"
          />
          <span className="font-extrabold tracking-tight text-adventure-ink">
            Dream<span className="text-adventure-ocean">Hacks</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 min-w-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 xl:px-3.5 py-2 text-sm font-bold rounded-full text-adventure-muted hover:text-adventure-ocean-deep hover:bg-adventure-sky transition-all duration-300 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href={APPLICATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 xl:ml-3 text-xs font-extrabold px-5 py-2.5 rounded-full adventure-btn !py-2.5 !px-5 whitespace-nowrap"
          >
            Register
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden p-2 rounded-full text-adventure-ink hover:bg-adventure-sky transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mt-2 max-w-5xl mx-auto nav-pill px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-bold text-adventure-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={APPLICATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block cinematic-btn-primary text-center mt-3 text-xs w-full"
          >
            Register
          </a>
        </div>
      )}
    </header>
  );
}
