"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const faqs = [
  {
    q: "Quels sont vos delais de livraison a Lome ?",
    a: "Selon le volume et la zone, les livraisons locales sont generalement traitees le jour meme.",
  },
  {
    q: "Comment payer une course ou un achat ?",
    a: "Le mode de paiement est confirme au lancement de la mission, avec recapitulatif clair sur WhatsApp.",
  },
  {
    q: "Faites-vous la reexpedition internationale ?",
    a: "Oui. Biliv organise la reception locale et la reexpedition selon le pays de destination.",
  },
  {
    q: "Pouvez-vous affecter un coursier dedie a une entreprise ?",
    a: "Oui, nous proposons des formules B2B adaptees pour flux reguliers et urgences.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBFBFD] py-24">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">FAQ</p>
        <StaggeredText
          as="h2"
          text="Questions frequentes"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />

        <div className="mt-8 space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.article
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#0f172a]">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen ? <p className="px-5 pb-5 text-sm leading-relaxed text-gray-500">{item.a}</p> : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
