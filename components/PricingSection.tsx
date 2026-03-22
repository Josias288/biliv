"use client";

import { motion } from "framer-motion";
import { BadgeDollarSign, Check, CircleDollarSign } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const packs = [
  {
    name: "Essentiel",
    price: "A partir de XOF 2 500",
    items: ["Livraison locale simple", "Confirmation WhatsApp", "Support rapide"],
    icon: CircleDollarSign,
  },
  {
    name: "Business",
    price: "Tarif sur volume",
    items: ["Flux reguliers B2B", "Coursiers dedies", "Priorite operationnelle"],
    icon: BadgeDollarSign,
  },
];

export default function PricingSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          Tarifs
        </p>
        <StaggeredText
          as="h2"
          text="Tarification simple et lisible"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Estimation rapide sur WhatsApp selon la destination, le volume et l&apos;urgence.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {packs.map((pack, index) => (
            <motion.article
              key={pack.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-3xl border border-gray-100 bg-[#FBFBFD] p-6"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
                <pack.icon className="h-5 w-5" />
              </div>
              <h3 className="title-tight text-xl font-black text-[#0f172a]">{pack.name}</h3>
              <p className="mt-1 text-sm font-semibold text-[#006837]">{pack.price}</p>
              <ul className="mt-4 space-y-2">
                {pack.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="mt-0.5 h-4 w-4 text-[#006837]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
