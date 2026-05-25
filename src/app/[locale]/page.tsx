import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "./_sections/Header";
import Hero from "./_sections/Hero";
import WhatIsThis from "./_sections/WhatIsThis";
import LegalFramework from "./_sections/LegalFramework";
import Process from "./_sections/Process";
import Participate from "./_sections/Participate";
import WhoWeAre from "./_sections/WhoWeAre";
import NextSession from "./_sections/NextSession";
import FAQ from "./_sections/FAQ";
import Documents from "./_sections/Documents";
import Footer from "./_sections/Footer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatIsThis />
        <LegalFramework />
        <Process />
        <Participate />
        <WhoWeAre />
        <NextSession />
        <FAQ />
        <Documents />
      </main>
      <Footer />
    </>
  );
}
