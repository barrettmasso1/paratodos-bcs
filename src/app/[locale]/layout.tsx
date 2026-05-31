import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/react";
import { routing } from "@/i18n/routing";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    metadataBase: new URL("https://paratodosbcs.mx"),
    title: {
      default: isEn
        ? "PARA TODOS A.C. — Our Region, Our Future"
        : "PARA TODOS A.C. — Nuestra Región, Nuestro Futuro",
      template: "%s · PARA TODOS A.C.",
    },
    description: isEn
      ? "A community conversation about how decisions get made in the Pacific South of BCS. Session: Thursday May 28, 5:30pm, Plaza Todos Santos."
      : "Una conversación comunitaria sobre cómo se toman las decisiones que afectan al Pacífico Sur de BCS. Sesión: jueves 28 de mayo, 5:30pm, Plaza Todos Santos.",
    openGraph: {
      title: isEn
        ? "Our Region, Our Future — PARA TODOS A.C."
        : "Nuestra Región, Nuestro Futuro — PARA TODOS A.C.",
      description: isEn
        ? "A community conversation about how decisions get made in the Pacific South of BCS."
        : "Una conversación sobre cómo se toman las decisiones que afectan nuestras comunidades del Pacífico Sur.",
      url: isEn ? "https://paratodosbcs.mx/en" : "https://paratodosbcs.mx",
      siteName: "PARA TODOS A.C.",
      locale: isEn ? "en_US" : "es_MX",
      type: "website",
      images: [
        {
          url: isEn ? "/og-image-en.png" : "/og-image.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isEn ? "Our Region, Our Future" : "Nuestra Región, Nuestro Futuro",
      description: isEn
        ? "A community conversation about the future of the Pacific South of BCS."
        : "Una conversación sobre el futuro del Pacífico Sur de BCS.",
      images: [isEn ? "/og-image-en.png" : "/og-image.png"],
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon.png", sizes: "32x32", type: "image/png" },
      ],
      apple: "/apple-icon.png",
    },
    alternates: {
      canonical: isEn ? "https://paratodosbcs.mx/en" : "https://paratodosbcs.mx",
      languages: {
        es: "https://paratodosbcs.mx",
        en: "https://paratodosbcs.mx/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-warm-white text-charcoal antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
