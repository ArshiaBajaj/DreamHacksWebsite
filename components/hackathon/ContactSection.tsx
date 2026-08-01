"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import AnimateIn from "./ui/AnimateIn";
import {
  CONTACT_FOUNDERS,
  CONTACT_MAILTO,
  VENUE_ADDRESS,
  VENUE_MAPS_URL,
  VENUE_NAME,
} from "./site-data";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" className="py-20 md:py-28 bg-adventure-sand">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimateIn>
            <h2 className="text-3xl md:text-4xl font-bold text-adventure-ink mb-8">
              Say <span className="text-adventure-ocean">Hi!</span> 👋
            </h2>

            <div className="space-y-4 mb-6">
              {CONTACT_FOUNDERS.map((person) => (
                <div
                  key={person.name}
                  className="rounded-2xl bg-white/70 border border-adventure-ocean/10 p-4 space-y-3"
                >
                  <p className="text-sm font-bold text-adventure-ink">{person.name}</p>
                  <a
                    href={person.emailHref}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-adventure-ocean/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail size={16} className="text-adventure-ocean-deep" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted">
                        Email
                      </p>
                      <p className="text-sm font-medium text-adventure-ink group-hover:text-adventure-ocean transition-colors break-all">
                        {person.email}
                      </p>
                    </div>
                  </a>
                  <a href={person.phoneHref} className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-adventure-ocean/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone size={16} className="text-adventure-ocean-deep" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-adventure-ink group-hover:text-adventure-ocean transition-colors">
                        {person.phone}
                      </p>
                    </div>
                  </a>
                </div>
              ))}
            </div>

            <a
              href={VENUE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-2xl bg-adventure-ocean/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin size={18} className="text-adventure-ocean-deep" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-adventure-muted">
                  Location
                </p>
                <p className="text-sm font-medium text-adventure-ink group-hover:text-adventure-ocean transition-colors">
                  {VENUE_NAME} · {VENUE_ADDRESS}
                </p>
              </div>
            </a>
          </AnimateIn>

          <AnimateIn delay={0.15}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `${CONTACT_MAILTO}?subject=DreamHacks%20from%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0A${encodeURIComponent(form.email)}`;
              }}
              className="adventure-card p-6 md:p-8 space-y-4"
            >
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="adventure-input"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="adventure-input"
              />
              <textarea
                placeholder="Your Message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="adventure-input resize-none"
              />
              <button type="submit" className="adventure-btn w-full">
                Send Message ✉️
              </button>
            </form>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
