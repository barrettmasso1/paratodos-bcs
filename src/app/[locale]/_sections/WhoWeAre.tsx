import { useTranslations } from "next-intl";

function Avatar({ initials, size = 80 }: { initials: string; size?: number }) {
  return (
    /* Swap to <Image> once photographer delivers — replace this div with:
       <Image src="/images/headshot-st.jpg" alt="Sarai Torres" width={size} height={size} className="rounded-full object-cover" /> */
    <div
      className="rounded-full bg-ocean-mid/20 border-2 border-ocean-mid/30 flex items-center justify-center font-heading font-semibold text-ocean-deep shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.35 }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

export default function WhoWeAre() {
  const t = useTranslations("whoWeAre");

  const quoteLines = t("quote")
    .split("\n\n")
    .filter(Boolean);

  return (
    <section
      id="quien"
      className="py-20 sm:py-28 relative overflow-hidden"
      aria-labelledby="quien-heading"
    >
      {/* Subtle background */}
      <div
        className="absolute inset-0 bg-ocean-deep/5"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(74,144,184,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="quien-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-8 text-center"
        >
          {t("section_title")}
        </h2>

        <p className="text-lg text-charcoal/80 text-center mb-12 max-w-2xl mx-auto">
          {t("body")}
        </p>

        {/* Founding committee */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-12">
          <h3 className="font-heading font-semibold text-ocean-deep text-lg mb-6">
            {t("committee_title")}
          </h3>
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="flex items-center gap-4">
              <Avatar initials="ST" size={64} />
              <div>
                <p className="font-semibold text-ocean-deep">
                  {t("member1_name")}
                </p>
                <p className="text-sm text-charcoal/60">{t("member1_role")}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Avatar initials="BM" size={64} />
              <div>
                <p className="font-semibold text-ocean-deep">
                  {t("member2_name")}
                </p>
                <p className="text-sm text-charcoal/60">{t("member2_role")}</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-charcoal/50 italic mt-6">
            {t("more_members")}
          </p>
        </div>

        {/* Origin story quote */}
        <div className="bg-ocean-deep rounded-2xl p-8 sm:p-10">
          <div className="text-sand-cream/40 text-6xl font-heading leading-none mb-4 select-none" aria-hidden="true">
            &ldquo;
          </div>
          <blockquote className="space-y-4">
            {quoteLines.map((para, i) => (
              <p key={i} className="text-white/85 leading-relaxed text-base sm:text-lg">
                {i === 0
                  ? para.replace(/^"/, "")
                  : i === quoteLines.length - 1
                  ? para.replace(/"$/, "")
                  : para}
              </p>
            ))}
          </blockquote>
          <footer className="mt-6 text-sand-cream/70 font-medium">
            {t("quote_attribution")}
          </footer>
        </div>
      </div>
    </section>
  );
}
