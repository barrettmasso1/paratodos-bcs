import { useTranslations } from "next-intl";

export default function WhatIsThis() {
  const t = useTranslations("whatIsThis");

  return (
    <section
      id="que-es"
      className="py-20 sm:py-28 bg-warm-white"
      aria-labelledby="que-es-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="que-es-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-12 text-center"
        >
          {t("section_title")}
        </h2>

        <div className="space-y-6 text-lg text-charcoal leading-relaxed">
          <p>{t("body1")}</p>
          <p>{t("body2")}</p>
          <p>{t("body3")}</p>
          <p>
            <strong className="text-ocean-deep font-semibold">
              {t("body4_question")}
            </strong>{" "}
            {t("body4_rest")}
          </p>
        </div>

        <div className="mt-12 p-6 bg-sand-cream rounded-2xl border-l-4 border-ocean-mid">
          <p className="text-ocean-deep text-base font-medium">
            {t("body4_question")}{" "}{t("body4_rest")}
          </p>
        </div>
      </div>
    </section>
  );
}
