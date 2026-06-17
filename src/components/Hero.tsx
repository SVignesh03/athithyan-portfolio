import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Animate left side elements smoothly cascading upwards
      if (leftContentRef.current) {
        tl.from(leftContentRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
        });
      }

      // Animate the right profile image fading and slightly scaling down into position
      if (imageWrapperRef.current) {
        tl.from(
          imageWrapperRef.current,
          {
            x: 40,
            opacity: 0,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=1.0",
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] md:min-h-screen w-full flex items-center bg-[#FAFAFA] px-6 md:px-12 lg:px-24 pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        {/* Left Column: Typography & Metrics Hierarchy */}
        <div
          ref={leftContentRef}
          className="lg:col-span-7 flex flex-col justify-center space-y-8 md:space-y-12"
        >
          {/* Availability Status Badge */}
          <div className="inline-flex items-center space-x-2 bg-white border border-[#E5E5E5] px-4 py-1.5 rounded-full w-fit shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-sans text-xs font-medium tracking-wide text-charcoal">
              Available for Strategic Consultation
            </span>
          </div>

          {/* Overlapping Identity Header */}
          <div className="space-y-4">
            <h2 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-slate-400">
              Co-Founder & HR, Codeverse Lab
            </h2>
            <h1 className="font-serif text-display-xl tracking-tight text-charcoal leading-[0.95]">
              <span className="block font-sans font-black text-slate-300 text-5xl md:text-6xl uppercase tracking-tight mb-2">
                IT'S ME
              </span>
              <span className="block font-sans font-black text-slate-300 text-5xl md:text-6xl uppercase tracking-tight mb-2">
                ATHITHYAN.K
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-charcoal via-slate-700 to-charcoal font-bold text-6xl md:text-8xl">
                GLOBAL LOGISTICS
              </span>
              <span className="block text-2xl md:text-3xl font-sans font-light tracking-wide text-charcoal-light mt-3">
                & Supply Chain Specialist
              </span>
            </h1>
          </div>

          {/* Elevating Narrative Statement */}
          <p className="font-sans text-base md:text-lg text-charcoal-light max-w-xl leading-relaxed">
            Navigating international boundaries with enterprise logistics
            leadership while co-directing organizational talent pipelines at
            Codeverse Lab. Turning system complexities into smooth, scalable
            horizons.
          </p>

          {/* Horizontal Metric Track */}
          <div className="pt-6 border-t border-[#E5E5E5] grid grid-cols-3 gap-4">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                4,400+
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1 uppercase tracking-wider">
                CBM Executed
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                4.2k+
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1 uppercase tracking-wider">
                Metric Tons
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                7.5k+
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1 uppercase tracking-wider">
                Cargo Units
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Framing Asset Wrapper */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={imageWrapperRef}
            className="relative w-full max-w-sm md:max-w-md aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 shadow-xl border-4 border-white"
          >
            {/* The primary profile rendering anchor */}
            <img
              src="/assets/athi.png"
              alt="Co-Founder Portrait"
              className="w-full h-full object-cover object-top filter contrast-[1.02]"
            />
            {/* Soft background light vignetting block to keep theme consistency */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Decorative Minimal Grid Accent Canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E5E5_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none z-0" />
    </section>
  );
};
