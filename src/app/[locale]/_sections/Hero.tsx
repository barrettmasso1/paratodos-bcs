import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      aria-label="Hero"
    >
      {/* Background gradient — swap for real photo by dropping hero-sunrise.jpg into public/images/ */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #0d2540 0%, #1e3a5f 30%, #2d5a8a 55%, #4a90b8 75%, #c4825e 90%, #e07a5f 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(74,144,184,0.25) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle wave texture at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(245,230,211,0.15) 0%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="inline-block text-sand-cream/70 text-sm font-medium tracking-widest uppercase mb-4">
            PARA TODOS A.C.
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-semibold text-white leading-tight mb-4">
          {t("headline")}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
          {t("subheadline")}
        </p>

        <blockquote className="italic text-white/65 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed border-l-2 border-sunset-coral/50 pl-4 text-left">
          {t("pullquote")}
        </blockquote>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#proxima-sesion"
            className="inline-flex items-center justify-center gap-2 bg-sunset-coral hover:bg-sunset-coral/90 text-white font-semibold text-base sm:text-lg px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            🎧 {t("cta_join")}
          </a>
          <a
            href="#participar"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 hover:border-white/50 font-semibold text-base sm:text-lg px-8 py-4 rounded-full transition-all backdrop-blur-sm"
          >
            💛 {t("cta_support")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
