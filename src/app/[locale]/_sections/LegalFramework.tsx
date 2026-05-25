import { useTranslations } from "next-intl";

const GATE_ICONS = ["1️⃣", "2️⃣", "3️⃣"];

export default function LegalFramework() {
  const t = useTranslations("legalFramework");

  const gates = [
    { label: t("gate1_label"), desc: t("gate1_desc") },
    { label: t("gate2_label"), desc: t("gate2_desc") },
    { label: t("gate3_label"), desc: t("gate3_desc") },
  ];

  return (
    <section
      id="marco-legal"
      className="py-20 sm:py-28 bg-ocean-deep"
      aria-labelledby="marco-legal-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="marco-legal-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-white mb-6 text-center"
        >
          {t("section_title")}
        </h2>

        <p className="text-white/80 text-lg text-center mb-12 max-w-2xl mx-auto">
          {t("intro")}
        </p>

        <div className="space-y-6 mb-10">
          {gates.map((gate, i) => (
            <div
              key={i}
              className="bg-white/8 border border-white/15 rounded-2xl p-6 flex gap-4"
            >
              <span className="text-3xl shrink-0" aria-hidden="true">
                {GATE_ICONS[i]}
              </span>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1 font-heading">
                  {gate.label}
                </h3>
                <p className="text-white/75 leading-relaxed">{gate.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-white/50 text-sm text-center italic mb-8">
          {t("legal_basis")}
        </p>

        <div className="bg-sand-cream/10 border border-sand-cream/20 rounded-2xl p-6">
          <p className="text-sand-cream text-center leading-relaxed">
            {t("conclusion")}
          </p>
        </div>
      </div>
    </section>
  );
}
