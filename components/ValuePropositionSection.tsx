"use client";

import { motion } from "framer-motion";
import { Bolt, MapPin, RefreshCcw, ShieldCheck } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const values = [
  {
    title: "Rapidité",
    description: "Delais optimises a Lome et dans tout le Togo avec une execution precise.",
    icon: Bolt,
  },
  {
    title: "Fiabilite",
    description: "Suivi clair, remise confirmee et gestion serieuse de chaque expedition.",
    icon: ShieldCheck,
  },
  {
    title: "Proximite",
    description: "Contact direct et reactif via WhatsApp. On est la, tout pres.",
    icon: MapPin,
  },
  {
    title: "Adaptabilite B2B/B2C",
    description: "Des flux adaptes aux particuliers, commerces et entreprises de la diaspora.",
    icon: RefreshCcw,
  },
];

export default function ValuePropositionSection() {
  return (
    <section id="pourquoi-nous" className="bg-[#FBFBFD] py-24 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
            Pourquoi nous
          </p>
          <StaggeredText
            as="h2"
            text="Pourquoi choisir Biliv SERVICES ?"
            className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Une proposition de valeur claire pour les clients locaux et la diaspora.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {values.map((value, index) => (
            <motion.article
              key={value.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-3xl border border-gray-100 bg-white p-6"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
                <value.icon className="h-5 w-5" />
              </div>
              <h3 className="title-tight text-lg font-black text-[#0f172a]">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{value.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
