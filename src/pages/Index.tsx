import { lazy, Suspense, useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { FastHeroSection } from "@/components/FastHeroSection";
import { TopOfferBanner } from "@/components/TopOfferBanner";
import { LazyOnVisible } from "@/components/LazyOnVisible";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { ProblemSignals } from "@/components/ProblemSignals";

const HomeDeferredSections = lazy(() => import("@/components/HomeDeferredSections"));
const PricingBanner = lazy(() => import("@/components/PricingBanner").then((m) => ({ default: m.PricingBanner })));
const TechnicianAvailability = lazy(() => import("@/components/TechnicianAvailability").then((m) => ({ default: m.TechnicianAvailability })));

// Skeleton placeholder to reserve space and avoid layout shifts during load
const SectionFallback = ({ height = "400px" }: { height?: string }) => (
  <div style={{ minHeight: height }} className="w-full" aria-hidden="true" />
);

const Index = () => {
  const [showNearFold, setShowNearFold] = useState(false);

  useEffect(() => {
    document.title = "Técnico de Informática em Curitiba | Conserto de PC e Notebook";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content",
        "Técnico de informática em Curitiba: conserto de PC e notebook, formatação, remoção de vírus e upgrade de SSD. Atendimento via WhatsApp, a partir de R$ 99,99."
      );
    }
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = "https://tecnicocuritiba.com.br/";
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = "https://tecnicocuritiba.com.br/";
    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage) ogImage.content = "https://tecnicocuritiba.com.br/og-image.jpg?v=20260711-1";
    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.content = "https://tecnicocuritiba.com.br/og-image.jpg?v=20260711-1";
    const id = window.setTimeout(() => {
      import("@/lib/analytics").then(({ trackPageView }) => trackPageView("/", "Home"));
    }, 1800);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const show = () => setShowNearFold(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(show, { timeout: 1600 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(show, 900);
    return () => window.clearTimeout(id);
  }, []);

  // Progressive scroll reveal: only below-fold secondary content is animated.
  // Critical hero copy/CTA remains visible immediately; reduced-motion and
  // browsers without IntersectionObserver keep the complete static content.
  useEffect(() => {
    if (
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) return;

    const root = document.getElementById("main-content");
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-home-reveal]"))
      .filter((target) => target.getBoundingClientRect().top >= window.innerHeight * 0.9);
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("anim-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

    targets.forEach((target) => {
      target.classList.add("anim-fade-up", "anim-ready");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove("anim-fade-up", "anim-ready", "anim-visible");
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <JsonLdSchema />
      <Header />
      <TopOfferBanner />
      <main id="main-content">
        <FastHeroSection />

        <ProblemSignals />

        {showNearFold ? (
          <section className="py-6 bg-background">
            <div className="container mx-auto">
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <Suspense fallback={<SectionFallback height="160px" />}>
                    <TechnicianAvailability />
                    <div className="flex items-center">
                      <PricingBanner />
                    </div>
                  </Suspense>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <LazyOnVisible minHeight="900px" rootMargin="-320px 0px" testId="home-deferred-sections-lazy">
          <Suspense fallback={<SectionFallback height="900px" />}>
            <HomeDeferredSections />
          </Suspense>
        </LazyOnVisible>
      </main>
    </div>
  );
};

export default Index;
