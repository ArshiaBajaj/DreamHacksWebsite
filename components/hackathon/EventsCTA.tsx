import AnimateIn from "./ui/AnimateIn";

export default function EventsCTA() {
  return (
    <section className="py-8 md:py-12 px-5 sm:px-8">
      <AnimateIn className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-adventure-ocean-deep min-h-[240px] md:min-h-[300px] flex items-center justify-center shadow-adventure">
          <div className="absolute inset-0 bg-gradient-to-br from-adventure-ocean to-adventure-ocean-deep opacity-90" />
          <div className="relative z-10 text-center px-6 py-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
              Workshops &amp; Mini-Events
            </h2>
            <a href="#schedule" className="adventure-btn">
              View Full Schedule
            </a>
          </div>
        </div>
      </AnimateIn>
    </section>
  );
}
