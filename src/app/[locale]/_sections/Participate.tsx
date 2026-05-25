"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

function DonationModal({
  path,
  onClose,
}: {
  path: "A" | "B";
  onClose: () => void;
}) {
  const isA = path === "A";
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-heading text-xl font-semibold text-ocean-deep mb-2">
          {isA ? "Opción A — Vita Insumos" : "Opción B — PARA TODOS A.C."}
        </h3>
        <p className="text-charcoal/70 text-sm mb-6">
          {isA
            ? "Factura inmediata disponible."
            : "Factura en proceso, pendiente registro SAT."}
        </p>

        {/* TODO: paste GHL form embed snippet here (Form 3, path={path}) */}
        <div
          id={`ghl-form-3-path-${path.toLowerCase()}`}
          className="border-2 border-dashed border-ocean-mid/30 rounded-xl p-6 text-center bg-sand-cream/30"
        >
          <p className="text-ocean-deep font-medium mb-2">Registro próximamente</p>
          <p className="text-sm text-charcoal/60 mb-4">
            Escríbenos a{" "}
            <a
              href="mailto:hola@paratodosbcs.mx"
              className="text-ocean-mid underline"
            >
              hola@paratodosbcs.mx
            </a>{" "}
            para coordinar tu donación.
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 text-sm text-charcoal/60 hover:text-charcoal transition-colors"
        >
          Cerrar / Close
        </button>
      </div>
    </div>
  );
}

export default function Participate() {
  const t = useTranslations("participate");
  const [donationPath, setDonationPath] = useState<"A" | "B" | null>(null);

  return (
    <section
      id="participar"
      className="py-20 sm:py-28 bg-sand-cream/40"
      aria-labelledby="participar-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="participar-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-14 text-center"
        >
          {t("section_title")}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Listen & Share */}
          <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col">
            <div className="text-4xl mb-4" aria-hidden="true">🎧</div>
            <h3 className="font-heading font-semibold text-ocean-deep text-xl mb-3">
              {t("card1_title")}
            </h3>
            <p className="text-charcoal/75 leading-relaxed flex-1">
              {t("card1_body")}
            </p>
            <a
              href="#proxima-sesion"
              className="mt-6 inline-flex items-center justify-center bg-ocean-deep hover:bg-ocean-deep/90 text-white font-medium py-3 px-6 rounded-full transition-all text-sm text-center"
            >
              📍 {t("card1_cta")}
            </a>
          </div>

          {/* Card 2: Volunteer */}
          <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col">
            <div className="text-4xl mb-4" aria-hidden="true">🛠️</div>
            <h3 className="font-heading font-semibold text-ocean-deep text-xl mb-3">
              {t("card2_title")}
            </h3>
            <p className="text-charcoal/75 leading-relaxed flex-1">
              {t("card2_body")}
            </p>

            {/* TODO: paste GHL form embed snippet here (Form 2 — Volunteer) */}
            <div
              id="ghl-form-2"
              className="mt-6 border-2 border-dashed border-ocean-mid/30 rounded-xl p-4 text-center bg-sand-cream/20"
            >
              <p className="text-sm text-charcoal/60 mb-2">
                Registro próximamente — registration opening soon
              </p>
              <a
                href="mailto:hola@paratodosbcs.mx?subject=Voluntario"
                className="inline-flex items-center justify-center bg-ocean-mid hover:bg-ocean-mid/90 text-white font-medium py-2.5 px-5 rounded-full transition-all text-sm"
              >
                {t("card2_cta")} →
              </a>
            </div>
          </div>

          {/* Card 3: Contribute */}
          <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col">
            <div className="text-4xl mb-4" aria-hidden="true">💛</div>
            <h3 className="font-heading font-semibold text-ocean-deep text-xl mb-3">
              {t("card3_title")}
            </h3>
            <p className="text-charcoal/75 leading-relaxed mb-4">
              {t("card3_body")}
            </p>

            <p className="text-sm text-charcoal/60 italic mb-3">
              {t("card3_interim")}
            </p>

            <div className="space-y-2 mb-4">
              <div className="text-sm">
                <span className="font-medium text-ocean-deep">
                  {t("card3_optA_label")}
                </span>{" "}
                <span className="text-charcoal/60">{t("card3_optA_desc")}</span>
              </div>
              <div className="text-sm">
                <span className="font-medium text-ocean-deep">
                  {t("card3_optB_label")}
                </span>{" "}
                <span className="text-charcoal/60">{t("card3_optB_desc")}</span>
              </div>
            </div>

            <div className="space-y-2 mt-auto">
              <button
                onClick={() => setDonationPath("A")}
                className="w-full bg-sunset-coral hover:bg-sunset-coral/90 text-white font-medium py-3 px-6 rounded-full transition-all text-sm"
              >
                {t("card3_btnA")}
              </button>
              <button
                onClick={() => setDonationPath("B")}
                className="w-full bg-ocean-deep hover:bg-ocean-deep/90 text-white font-medium py-3 px-6 rounded-full transition-all text-sm"
              >
                {t("card3_btnB")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {donationPath && (
        <DonationModal
          path={donationPath}
          onClose={() => setDonationPath(null)}
        />
      )}
    </section>
  );
}
