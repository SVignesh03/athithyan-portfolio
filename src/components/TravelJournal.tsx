import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { travelArticles, TravelArticle } from "../data/travelArticles";
import { useParallax } from "../hooks/useScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const ArticleCard = ({
  article,
  index,
}: {
  article: TravelArticle;
  index: number;
}) => {
  // Explicitly ensure the custom hook types it as an image element
  const imageRef = useParallax(0.15);
  // Ensure the card ref matches the semantic <article> element (HTMLElement)
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: index * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
    }, card);

    return () => ctx.revert();
  }, [index]);

  return (
    <article ref={cardRef} className="group">
      <div className="relative overflow-hidden mb-4">
        <div className="aspect-[4/3] md:aspect-[3/2]">
          <img
            ref={imageRef as any}
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="space-y-2">
        <span className="font-sans text-xs uppercase tracking-widest text-slate-muted">
          {article.location}
        </span>
        <h3 className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-slate-muted transition-colors">
          {article.title}
        </h3>
        <p className="font-sans text-sm text-charcoal-light leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
      </div>
    </article>
  );
};

const FeatureCard = ({ article }: { article: TravelArticle }) => {
  const imageRef = useParallax(0.2);
  const cardRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 60%",
        },
      });
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={cardRef} className="group relative">
      <div className="relative min-h-[60vh] md:min-h-[70vh] overflow-hidden">
        <img
          ref={imageRef as any}
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
        <div
          ref={contentRef}
          className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-cream/70 mb-4 block">
            {article.location}
          </span>
          <h3 className="font-serif text-display-md text-cream mb-4">
            {article.title}
          </h3>
          <p className="font-sans text-lg text-cream/90 leading-relaxed max-w-2xl">
            {article.excerpt}
          </p>
        </div>
      </div>
    </article>
  );
};

const AviationCard = ({ article }: { article: TravelArticle }) => {
  const imageRef = useParallax(0.1);
  const cardRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 65%",
        },
      });
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={cardRef}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
    >
      <div className="relative overflow-hidden order-2 md:order-1">
        <div className="aspect-[16/10]">
          <img
            ref={imageRef as any}
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div ref={contentRef} className="order-1 md:order-2 space-y-6">
        <span className="font-sans text-xs uppercase tracking-widest text-slate-muted">
          Passion
        </span>
        <h3 className="font-serif text-display-md text-charcoal">
          {article.title}
        </h3>
        <p className="font-sans text-base md:text-lg text-charcoal-light leading-relaxed">
          {article.excerpt}
        </p>
      </div>
    </article>
  );
};

export const TravelJournal = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  const introArticle = travelArticles.find((a) => a.id === "intro");
  const kedarnathArticle = travelArticles.find((a) => a.id === "kedarnath");
  const aviationArticle = travelArticles.find((a) => a.id === "aviation");
  const regularArticles = travelArticles.filter(
    (a) => !["intro", "kedarnath", "aviation"].includes(a.id),
  );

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

      gsap.from(introRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.15,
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
    <section ref={sectionRef} className="py-section-lg px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <header ref={headerRef} className="mb-16 md:mb-24">
          <h2 className="font-serif text-display-lg text-charcoal mb-4">
            Exploremos el Mundo
          </h2>
          <p className="font-sans text-sm uppercase tracking-widest text-slate-muted">
            Travel & Aviation Journal
          </p>
        </header>

        {introArticle && (
          <div ref={introRef} className="mb-16 md:mb-24 max-w-3xl">
            <p className="font-sans text-xl md:text-2xl text-charcoal-light leading-relaxed">
              {introArticle.excerpt}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {regularArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>

        {kedarnathArticle && (
          <div className="mb-16 md:mb-24 -mx-6 md:-mx-12 lg:-mx-24">
            <FeatureCard article={kedarnathArticle} />
          </div>
        )}

        {aviationArticle && (
          <div className="py-16 md:py-24">
            <AviationCard article={aviationArticle} />
          </div>
        )}
      </div>
    </section>
  );
};
