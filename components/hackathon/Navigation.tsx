"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "./site-data";
import { useVoyage } from "./voyage/VoyageContext";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openBoardingPass } = useVoyage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        overHero
          ? "bg-gradient-to-b from-adventure-ink/60 to-transparent backdrop-blur-[2px]"
          : "bg-white/95 backdrop-blur-xl shadow-[0_1px_0_rgba(26,58,74,0.06)]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <Image
            src="/dreamhacks-logo.png"
            alt=""
            width={32}
            height={32}
            className="rounded-lg ring-1 ring-white/20 group-hover:ring-white/40 transition-all"
          />
          <span
            className={`font-bold tracking-tight transition-colors ${
              overHero ? "text-white" : "text-adventure-ink"
            }`}
          >
            Dream<span className={overHero ? "text-adventure-sun" : "text-adventure-ocean"}>Hacks</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                overHero
                  ? "text-white/75 hover:text-white hover:bg-white/10"
                  : "text-adventure-muted hover:text-adventure-ocean-deep hover:bg-adventure-ocean/5"
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openBoardingPass}
            className={`ml-3 text-xs font-bold px-5 py-2.5 rounded-full transition-all duration-300 ${
              overHero
                ? "bg-adventure-sun text-adventure-ink hover:brightness-110 shadow-[0_4px_24px_rgba(255,183,3,0.35)]"
                : "adventure-btn !py-2.5 !px-5"
            }`}
          >
            Reserve Berth
          </button>
        </nav>

        <button
          type="button"
          className={`md:hidden p-2 rounded-lg transition-colors ${
            overHero ? "text-white hover:bg-white/10" : "text-adventure-ink"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-adventure-ink/95 backdrop-blur-xl border-t border-white/10 px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-white/90"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openBoardingPass();
            }}
            className="block cinematic-btn-primary text-center mt-3 text-xs w-full"
          >
            Reserve Berth
          </button>
        </div>
      )}
    </header>
  );
}
