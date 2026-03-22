"use client";

import { motion } from "framer-motion";
import { Gift, PackageOpen, Send } from "lucide-react";
import type { ComponentType } from "react";
import StaggeredText from "@/components/ui/StaggeredText";

const diasporaCases = [
  "Achats locaux pour vos proches au Togo",
  "Reexpedition de colis vers l'international",
  "Livraison rapide de cadeaux et documents",
];

export default function DiasporaSection() {
  return (
    <section className="bg-[#FBFBFD] py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
            Diaspora
          </p>
          <StaggeredText
            as="h2"
            text="Un service pense pour la diaspora togolaise"
            className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
          />
          <p className="mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">
            Meme a distance, vous pilotez vos envois, achats et livraisons avec une equipe
            locale de confiance.
          </p>
          <ul className="mt-6 space-y-3">
            {diasporaCases.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#F15A24]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="rounded-3xl border border-gray-100 bg-white p-6"
        >
          <div className="grid grid-cols-3 gap-4">
            <FeatureIcon icon={Gift} label="Cadeaux" />
            <FeatureIcon icon={PackageOpen} label="Colis" />
            <FeatureIcon icon={Send} label="Envois" />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-gray-600">
            Process fluide: vous validez sur WhatsApp, Biliv execute localement et vous confirme
            chaque etape.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureIcon({
  icon: Icon,
  label,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-[#FBFBFD] p-4 text-center">
      <div className="mx-auto mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-xs font-semibold text-gray-600">{label}</p>
    </div>
  );
}
