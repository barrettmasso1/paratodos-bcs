import { useTranslations } from "next-intl";
import { MapPin, Calendar, Clock, Globe } from "lucide-react";

export default function NextSession() {
  const t = useTranslations("nextSession");

  return (
    <section
      id="proxima-sesion"
      className="py-20 sm:py-28 bg-ocean-deep"
      aria-labelledby="sesion-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="sesion-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-white mb-4 text-center"
        >
          {t("section_title")}
        </h2>

        {/* Featured event block */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-8 mb-10">
          <p className="text-sand-cream font-semibold text-sm uppercase tracking-widest mb-6">
            {t("event_label")}
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white">
              <Calendar size={20} className="text-sunset-coral shrink-0" aria-hidden="true" />
              <span className="text-lg font-semibold">{t("event_date")}</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <Clock size={20} className="text-sunset-coral shrink-0" aria-hidden="true" />
              <span className="text-lg font-semibold">{t("event_time")}</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <MapPin size={20} className="text-sunset-coral shrink-0" aria-hidden="true" />
              <span className="text-lg font-semibold">{t("event_location")}</span>
            </div>
            <div className="flex items-center gap-3 text-white/70">
              <Globe size={20} className="text-ocean-mid shrink-0" aria-hidden="true" />
              <span className="text-base">{t("event_language")}</span>
            </div>
          </div>
        </div>

        {/* Signup form container */}
        {/* TODO: paste GHL form embed snippet here (Form 1 — Session Signup) */}
        <div
          id="ghl-form-1"
          className="bg-white/8 border-2 border-dashed border-white/25 rounded-2xl p-8 text-center mb-8"
        >
          <h3 className="text-white font-heading font-semibold text-xl mb-2">
            {t("form_placeholder_title")}
          </h3>
          <p className="text-white/65 mb-6">{t("form_placeholder_body")}</p>
          <a
            href="mailto:hola@paratodosbcs.mx?subject=Sesión 28 mayo"
            className="inline-flex items-center justify-center bg-sunset-coral hover:bg-sunset-coral/90 text-white font-semibold px-8 py-3 rounded-full transition-all"
          >
            hola@paratodosbcs.mx
          </a>
        </div>

        <p className="text-white/55 text-sm text-center leading-relaxed">
          {t("also_online")}
        </p>
      </div>
    </section>
  );
}
