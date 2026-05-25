import { useTranslations } from "next-intl";
import { FileText, Download, Lock } from "lucide-react";

type DocItem = {
  title: string;
  description: string;
  href: string | null;
  available: boolean;
};

export default function Documents() {
  const t = useTranslations("documents");
  const items = t.raw("items") as DocItem[];

  return (
    <section
      id="documentos"
      className="py-20 sm:py-28 bg-sand-cream/30"
      aria-labelledby="documentos-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="documentos-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-12 text-center"
        >
          {t("section_title")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((doc, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-6 border transition-all ${
                doc.available
                  ? "border-ocean-mid/20 hover:border-ocean-mid/50 hover:shadow-md"
                  : "border-charcoal/10 opacity-60"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                  doc.available ? "bg-ocean-mid/10" : "bg-charcoal/5"
                }`}
              >
                {doc.available ? (
                  <FileText
                    size={20}
                    className="text-ocean-mid"
                    aria-hidden="true"
                  />
                ) : (
                  <Lock
                    size={18}
                    className="text-charcoal/30"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3
                className={`font-heading font-semibold text-base mb-1 ${
                  doc.available ? "text-ocean-deep" : "text-charcoal/50"
                }`}
              >
                {doc.title}
              </h3>
              <p
                className={`text-sm leading-snug mb-4 ${
                  doc.available ? "text-charcoal/65" : "text-charcoal/40"
                }`}
              >
                {doc.description}
              </p>
              {doc.available && doc.href ? (
                <a
                  href={doc.href}
                  download
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ocean-mid hover:text-ocean-deep transition-colors"
                  aria-label={`${t("download")} ${doc.title}`}
                >
                  <Download size={15} aria-hidden="true" />
                  {t("download")}
                </a>
              ) : (
                <span className="text-sm text-charcoal/35 italic">
                  {t("coming_soon")}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
