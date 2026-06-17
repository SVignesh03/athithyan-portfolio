import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timelineEvents } from "../data/travelArticles";

gsap.registerPlugin(ScrollTrigger);

export const OriginsFooter = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const eventsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      const events = eventsContainerRef.current?.children;
      if (events) {
        gsap.from(events, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: eventsContainerRef.current,
            start: "top 80%",
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="py-section-lg px-6 md:px-12 lg:px-24 bg-cream-light border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <header ref={headerRef} className="mb-16 md:mb-24">
          <h2 className="font-serif text-display-md text-charcoal mb-4">
            Origins
          </h2>
          <p className="font-sans text-sm uppercase tracking-widest text-slate-muted">
            The Journey Thus Far
          </p>
        </header>

        <div className="relative">
          <div className="absolute left-0 md:left-1/4 top-0 bottom-0 w-px bg-border" />

          <div ref={eventsContainerRef} className="space-y-12 md:space-y-0">
            {timelineEvents.map((event, index) => (
              <TimelineEvent key={index} event={event} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-24 md:mt-32 pt-8 border-t border-border-light">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="font-sans text-xs text-slate-muted">
              Crafted with intention. Built for impact.
            </p>
            <p className="font-sans text-xs text-slate-muted">
              &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const TimelineEvent = ({
  event,
}: {
  event: (typeof timelineEvents)[0];
  index: number;
}) => {
  return (
    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 pb-12 md:pb-16">
      <div className="md:col-span-1 md:text-right">
        {event.year && (
          <span className="font-serif text-lg text-charcoal">{event.year}</span>
        )}
        {event.isPlaceholder && (
          <span className="font-sans text-xs text-slate-muted">
            To be added
          </span>
        )}
      </div>

      <div className="md:col-span-3 relative pl-8 md:pl-12">
        <div className="absolute left-0 md:left-0 top-1.5 w-2 h-2 rounded-full bg-charcoal -translate-x-1/2" />

        <h3 className="font-serif text-lg text-charcoal mb-2">{event.title}</h3>
        <p className="font-sans text-sm text-slate-muted leading-relaxed">
          {event.description}
        </p>
      </div>
    </div>
  );
};
