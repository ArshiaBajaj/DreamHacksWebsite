"use client";

import Image from "next/image";
import { Leaf } from "lucide-react";
import { BRAND_SUSTAINABILITY_IMAGE } from "./site-data";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function BrandMomentSection() {
  return (
    <section id="brand" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <AnimateIn direction="left">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(26,58,74,0.12)] border border-adventure-ocean/[0.08] group">
              <div className="absolute inset-0 bg-gradient-to-t from-adventure-ink/30 via-transparent to-transparent z-10 pointer-events-none" />
              <Image
                src={BRAND_SUSTAINABILITY_IMAGE}
                alt="DreamHacks sustainability island hackathon scene"
                width={1024}
                height={559}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-white/50">
                <Leaf size={14} className="text-adventure-palm" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-adventure-ink">
                  Sustainability Zone
                </span>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn direction="right" delay={0.1}>
            <SectionHeading
              label="Brand Moment"
              title={
                <>
                  Hack the Future on an{" "}
                  <span className="text-adventure-ocean italic">Island</span>
                </>
              }
              description="DreamHacks isn't just code in a classroom — it's solar-powered pavilions, ocean tech, and green innovation under palm trees at Georgia Tech. Build projects that matter for the planet."
            />
            <ul className="space-y-3 mb-8">
              {[
                "Reduce, Reuse, Recode — sustainability is a core island zone",
                "A full day of building with mentors from Georgia Tech",
                "Free for high school students from across Georgia",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-adventure-muted leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-adventure-ocean shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#tracks" className="adventure-btn-outline text-sm">
              Explore Island Zones
            </a>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
