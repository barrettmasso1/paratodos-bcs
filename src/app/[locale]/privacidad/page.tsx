import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-warm-white pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-ocean-mid hover:text-ocean-deep text-sm mb-8 inline-block transition-colors">
          ← {locale === "es" ? "Volver al inicio" : "Back to home"}
        </Link>

        <h1 className="font-heading text-3xl font-semibold text-ocean-deep mb-8">
          {locale === "es" ? "Política de Privacidad" : "Privacy Policy"}
        </h1>

        <div className="prose prose-slate max-w-none text-charcoal space-y-6 text-base leading-relaxed">
          {locale === "es" ? (
            <>
              <p>
                <strong>PARA TODOS A.C.</strong> — Asociación Civil registrada en México —
                respeta y protege la privacidad de quienes interactúan con nuestros servicios
                digitales y formularios.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Datos que recopilamos</h2>
              <p>
                Recopilamos únicamente los datos que usted proporciona voluntariamente al completar
                nuestros formularios: nombre, correo electrónico, número de WhatsApp (opcional) y
                comunidad de residencia.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Uso de los datos</h2>
              <p>
                Sus datos se utilizan exclusivamente para: (1) enviarle actualizaciones e invitaciones
                a sesiones comunitarias que usted haya solicitado, (2) coordinar su participación como
                voluntario, o (3) procesar intenciones de donación. No vendemos ni compartimos sus datos
                con terceros ajenos al proceso de PARA TODOS A.C.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Derechos ARCO</h2>
              <p>
                Conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares,
                usted puede ejercer sus derechos de Acceso, Rectificación, Cancelación u Oposición (ARCO)
                enviando un correo a{" "}
                <a href="mailto:hola@paratodosbcs.mx" className="text-ocean-mid underline">
                  hola@paratodosbcs.mx
                </a>.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Cookies y analítica</h2>
              <p>
                Este sitio utiliza Vercel Web Analytics, una solución de analítica sin cookies que no
                rastrea individuos ni comparte datos con terceros. No utilizamos Google Analytics ni
                publicidad digital.
              </p>
              <p className="text-charcoal/50 text-sm">
                Última actualización: mayo 2026
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>PARA TODOS A.C.</strong> — a civil association registered in Mexico —
                respects and protects the privacy of those who interact with our digital services
                and forms.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Data we collect</h2>
              <p>
                We collect only data you voluntarily provide when completing our forms: name, email
                address, WhatsApp number (optional), and community of residence.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">How we use your data</h2>
              <p>
                Your data is used exclusively to: (1) send you updates and session invitations you
                requested, (2) coordinate your volunteer participation, or (3) process donation
                intentions. We do not sell or share your data with third parties outside the
                PARA TODOS A.C. process.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Your rights</h2>
              <p>
                Under Mexico&apos;s Federal Law on Protection of Personal Data, you may exercise your
                rights of Access, Rectification, Cancellation, or Opposition by emailing{" "}
                <a href="mailto:hola@paratodosbcs.mx" className="text-ocean-mid underline">
                  hola@paratodosbcs.mx
                </a>.
              </p>
              <h2 className="font-heading text-xl font-semibold text-ocean-deep">Analytics</h2>
              <p>
                This site uses Vercel Web Analytics, a cookie-free analytics solution that does not
                track individuals or share data with third parties. We do not use Google Analytics
                or digital advertising.
              </p>
              <p className="text-charcoal/50 text-sm">
                Last updated: May 2026
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
