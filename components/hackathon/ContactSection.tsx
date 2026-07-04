"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import AnimateIn from "./ui/AnimateIn";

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
            <div className="space-y-5">
              {[
                { icon: Mail, label: "Email", value: "help.dreamhacks@gmail.com", href: "mailto:help.dreamhacks@gmail.com" },
                { icon: Phone, label: "Phone", value: "(762) 499-0497", href: "tel:+17624990497" },
                { icon: MapPin, label: "Location", value: "Georgia Tech, Atlanta, GA", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-2xl bg-adventure-ocean/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon size={18} className="text-adventure-ocean-deep" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-adventure-muted">{label}</p>
                    <p className="text-sm font-medium text-adventure-ink group-hover:text-adventure-ocean transition-colors">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn delay={0.15}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `mailto:help.dreamhacks@gmail.com?subject=DreamHacks%20from%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0A${encodeURIComponent(form.email)}`;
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
