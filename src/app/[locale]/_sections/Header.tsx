"use client";

import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleLocale() {
    const next = locale === "es" ? "en" : "es";
    if (typeof window !== "undefined") {
      localStorage.setItem("PARA_TODOS_LOCALE", next);
    }
    router.replace(pathname, { locale: next });
  }

  const navLinks = [
    { href: "#que-es", label: t("que_es") },
    { href: "#marco-legal", label: t("marco_legal") },
    { href: "#proceso", label: t("proceso") },
    { href: "#participar", label: t("participar") },
    { href: "#quien", label: t("quien") },
    { href: "#proxima-sesion", label: t("sesion") },
    { href: "#preguntas", label: t("preguntas") },
    { href: "#documentos", label: t("documentos") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ocean-deep/95 backdrop-blur-sm shadow-lg"
          : "bg-ocean-deep"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="flex items-center gap-2 shrink-0">
            <Image
              src="/brand/logo-horizontal-light.svg"
              alt="PARA TODOS A.C."
              width={160}
              height={36}
              priority
              className="h-8 w-auto"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/80 hover:text-white transition-colors font-body"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLocale}
              className="text-sm font-medium text-white/90 hover:text-white border border-white/30 hover:border-white/60 px-3 py-1.5 rounded-full transition-all"
              aria-label={`Switch to ${locale === "es" ? "English" : "Español"}`}
            >
              {t("lang_toggle")}
            </button>

            <button
              className="lg:hidden text-white p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t("menu_close") : t("menu_open")}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-ocean-deep border-t border-white/10">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white py-2.5 text-base transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
