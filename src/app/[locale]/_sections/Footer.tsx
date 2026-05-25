import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const buildDate = new Date().toLocaleDateString(
    locale === "es" ? "es-MX" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const navLinks = [
    { href: "#que-es", label: tNav("que_es") },
    { href: "#marco-legal", label: tNav("marco_legal") },
    { href: "#proceso", label: tNav("proceso") },
    { href: "#participar", label: tNav("participar") },
    { href: "#proxima-sesion", label: tNav("sesion") },
    { href: "#preguntas", label: tNav("preguntas") },
    { href: "#documentos", label: tNav("documentos") },
  ];

  return (
    <footer
      id="contacto"
      className="bg-ocean-deep text-white"
      aria-label="Footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#hero" className="inline-block mb-4">
              <Image
                src="/brand/logo-horizontal-light.svg"
                alt="PARA TODOS A.C."
                width={160}
                height={36}
                className="h-9 w-auto"
              />
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              {t("tagline")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
              {locale === "es" ? "Secciones" : "Sections"}
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/65 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
              {t("contact_title")}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-sunset-coral shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${t("email")}`}
                  className="text-white/75 hover:text-white text-sm transition-colors"
                >
                  {t("email")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-sunset-coral shrink-0" aria-hidden="true" />
                <span className="text-white/75 text-sm">{t("location")}</span>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs text-white/40 mb-1">
                {locale === "es" ? "También disponible en" : "Also available in"}
              </p>
              <Link
                href="/"
                locale={locale === "es" ? "en" : "es"}
                className="text-sm text-ocean-mid hover:text-white transition-colors"
              >
                {locale === "es" ? "English" : "Español"}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/35">
          <div className="space-y-1">
            <p>{t("legal_name")}</p>
            <p>
              {t("last_updated")}{" "}
              <time dateTime={new Date().toISOString().split("T")[0]}>
                {buildDate}
              </time>
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/privacidad"
              className="hover:text-white/60 transition-colors"
            >
              {t("privacy_policy")}
            </Link>
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              {t("credits")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
