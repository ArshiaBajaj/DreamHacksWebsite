import AnimateIn from "./ui/AnimateIn";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <AnimateIn>
          <span className="adventure-pill mb-6 inline-block">About DreamHacks</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-adventure-ink mb-6">
            Georgia Tech&apos;s{" "}
            <span className="text-adventure-ocean italic">High School</span> Hackathon
          </h2>
          <p className="text-adventure-muted leading-relaxed max-w-2xl mx-auto mb-10">
            We&apos;re a crew of high school students who teamed up with Georgia Tech to create the
            hackathon we wished existed — fun, welcoming, and built for beginners and builders alike.
            Late August 2026 at GT Oasis.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.25}>
          <a href="#crew" className="adventure-btn text-sm">
            Meet the Crew
          </a>
        </AnimateIn>
      </div>
    </section>
  );
}
