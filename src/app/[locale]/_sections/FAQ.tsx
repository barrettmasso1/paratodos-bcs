"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = { q: string; a: string };

function AccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = `faq-${index}`;
  const panelId = `faq-panel-${index}`;

  return (
    <div className="border-b border-charcoal/10 last:border-0">
      <h3>
        <button
          id={id}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full flex items-center justify-between py-5 text-left gap-4 text-ocean-deep font-medium hover:text-ocean-mid transition-colors group"
        >
          <span className="text-base sm:text-lg leading-snug">{item.q}</span>
          <ChevronDown
            size={20}
            className={`shrink-0 text-ocean-mid/60 group-hover:text-ocean-mid transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={id}
        hidden={!isOpen}
        className="pb-5 pr-8"
      >
        <p className="text-charcoal/75 leading-relaxed">{item.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqItem[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section
      id="preguntas"
      className="py-20 sm:py-28 bg-warm-white"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-ocean-deep mb-12 text-center"
        >
          {t("section_title")}
        </h2>

        <div className="bg-white rounded-2xl shadow-sm divide-y divide-charcoal/8 px-6 sm:px-8">
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
