import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { metrics } from "../data/travelArticles";

gsap.registerPlugin(ScrollTrigger);

export const LogisticsPanel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      gsap.from(contentRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });

      const metricCards = metricsRef.current?.querySelectorAll(".metric-card");
      if (metricCards) {
        gsap.from(metricCards, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: metricsRef.current,
            start: "top 75%",
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section-lg px-6 md:px-12 lg:px-24 bg-cream-light"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              ref={headlineRef}
              className="font-serif text-display-md text-charcoal mb-8"
            >
              Global Logistics Operations
            </h2>
            <div ref={contentRef} className="space-y-6">
              <p className="text-lg md:text-xl text-charcoal-light leading-relaxed">
                Gained hands-on experience in global liner shipping operations
                through roles at{" "}
                <span className="font-medium text-charcoal">Maersk</span>, one
                of the world's largest container shipping companies, and{" "}
                <span className="font-medium text-charcoal">
                  Swire Shipping
                </span>
                , supporting international trade and cargo movement across
                multiple regions.
              </p>
              <p className="text-base md:text-lg text-slate-muted leading-relaxed">
                Managed FCL, LCL, and breakbulk and DG shipment operations,
                handling import/export documentation, cargo execution, freight
                invoicing, and vessel-stowage.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={metricsRef}
              className="border border-border bg-cream p-6 md:p-8"
            >
              <h3 className="font-sans text-xs uppercase tracking-widest text-slate-muted mb-8">
                Key Metrics
              </h3>
              <div className="space-y-8">
                {metrics.map((metric, index) => (
                  <MetricCard key={index} metric={metric} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricCard = ({ metric }: { metric: (typeof metrics)[0] }) => {
  return (
    <div className="metric-card border-t border-border pt-6 group">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="font-serif text-4xl md:text-5xl text-charcoal">
          {metric.value}
        </span>
        <span className="font-sans text-sm text-slate-muted">
          {metric.unit}
        </span>
      </div>
      <p className="font-sans text-sm text-charcoal-light leading-relaxed">
        {metric.label}
      </p>
    </div>
  );
};
