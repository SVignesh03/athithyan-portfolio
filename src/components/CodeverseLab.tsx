import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const CodeverseLab = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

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

      gsap.from(quoteRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });

      gsap.from(linkRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-section-lg px-6 md:px-12 lg:px-24 bg-charcoal"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 lg:col-start-1">
            <h2
              ref={headlineRef}
              className="font-serif text-display-md text-cream mb-8"
            >
              Building Elite Teams.
              <br />
              Fostering Innovation.
            </h2>

            <blockquote
              ref={quoteRef}
              className="border-l-2 border-sage-muted pl-6 md:pl-8"
            >
              <p className="font-sans text-lg md:text-xl text-cream/90 leading-relaxed italic">
                "At Codeverse Lab, we foster an entrepreneurial mindset where
                innovation, ownership, and problem-solving drive everything we
                do. We believe great teams are built by empowering people to
                take initiative, learn fast, collaborate openly, and turn ideas
                into impactful solutions."
              </p>
            </blockquote>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end">
            <div className="space-y-8">
              <div className="h-px bg-cream/20" />

              <a
                ref={linkRef}
                href="https://codeverse-lab-website.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-cream hover:text-sage-muted transition-colors duration-300"
              >
                <span className="font-sans text-sm uppercase tracking-widest">
                  Visit Codeverse Lab
                </span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </a>

              <p className="font-sans text-sm text-cream/50 leading-relaxed">
                Software Engineering <br /> & Web Design Enterprise
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
