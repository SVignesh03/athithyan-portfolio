import { useState, useEffect } from "react";

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm border-b border-border-light py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex justify-between items-center">
          <a href="#" className="font-serif text-lg text-charcoal">
            ATHITHYAN K
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#logistics"
              className="font-sans text-xs uppercase tracking-widest text-slate-muted hover:text-charcoal transition-colors"
            >
              Logistics
            </a>
            <a
              href="#codeverse"
              className="font-sans text-xs uppercase tracking-widest text-slate-muted hover:text-charcoal transition-colors"
            >
              Codeverse Lab
            </a>
            <a
              href="#travel"
              className="font-sans text-xs uppercase tracking-widest text-slate-muted hover:text-charcoal transition-colors"
            >
              Travel
            </a>
            <a
              href="#origins"
              className="font-sans text-xs uppercase tracking-widest text-slate-muted hover:text-charcoal transition-colors"
            >
              Origins
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
