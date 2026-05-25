import { useTranslations } from "next-intl";

const STAGE_ICONS = ["🌱", "🗳️", "🏛️"];
const STAGE_COLORS = [
  { bg: "bg-ocean-mid/10", border: "border-ocean-mid/30", icon: "bg-ocean-mid/20" },
  { bg: "bg-ocean-deep/8", border: "border-ocean-deep/20", icon: "bg-ocean-deep/15" },
  { bg: "bg-sand-cream/60", border: "border-sand-cream", icon: "bg-sand-cream" },
];

export default function Process() {
  const t = useTranslations("process");

  const stages = [
    {
      name: t("stage1_name"),
      duration: t("stage1_duration"),
      cost: t("stage1_cost"),
      items: t.raw("stage1_items") as string[],
    },
    {
      name: t("stage2_name"),
      duration: t("stage2_duration"),
      cost: t("stage2_cost"),
      items: t.raw("stage2_items") as string[],
    },
    {
      name: t("stage3_name"),
      duration: t("stage3_duration"),
      cost: t("stage3_cost"),
      items: t.raw("stage3_items") as string[],
    },
  ];

  const commitments = [
    { title: t("commitment1_title"), body: t("commitment1_body") },
    { title: t("commitment2_title"), body: t("commitment2_body") },
    { title: t("commitment3_title"), body: t("commitment3_body") },
  ];

  return (
    <section
      id="proceso"
      className="py-20 sm:py-28 bg-warm-white"
      aria-labelledby="proceso-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="proceso-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-14 text-center"
        >
          {t("section_title")}
        </h2>

        {/* Stage cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stages.map((stage, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-6 ${STAGE_COLORS[i].bg} ${STAGE_COLORS[i].border}`}
            >
              <div className={`w-12 h-12 rounded-xl ${STAGE_COLORS[i].icon} flex items-center justify-center text-2xl mb-4`}>
                {STAGE_ICONS[i]}
              </div>
              <h3 className="font-heading font-semibold text-ocean-deep text-lg mb-1">
                {stage.name}
              </h3>
              <p className="text-sm text-charcoal/60 mb-1">{stage.duration}</p>
              <p className="text-sm font-medium text-ocean-mid mb-4">{stage.cost}</p>
              <ul className="space-y-2">
                {stage.items.map((item, j) => (
                  <li key={j} className="flex gap-2 text-sm text-charcoal/80">
                    <span className="text-ocean-mid shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Three commitments */}
        <div className="bg-ocean-deep rounded-2xl p-8 space-y-6">
          <h3 className="text-white font-heading font-semibold text-xl text-center mb-6">
            Nuestros compromisos / Our commitments
          </h3>
          {commitments.map((c, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-sunset-coral text-xl shrink-0 mt-0.5" aria-hidden="true">
                🔒
              </span>
              <div>
                <span className="text-white font-semibold">{c.title}</span>{" "}
                <span className="text-white/75">{c.body}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
