"use client";

import { motion } from "framer-motion";
import { Globe2, MapPinned, Navigation } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const zones = [
  {
    title: "Lome",
    eta: "30 a 120 min",
    icon: MapPinned,
  },
  {
    title: "Interieur du Togo",
    eta: "24h a 72h",
    icon: Navigation,
  },
  {
    title: "Diaspora / International",
    eta: "Selon destination",
    icon: Globe2,
  },
];

export default function CoverageSection() {
  return (
    <section className="bg-[#FBFBFD] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          Zones couvertes
        </p>
        <StaggeredText
          as="h2"
          text="Lome, Togo et diaspora"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Biliv SERVICES opere localement et internationalement avec des delais estimes clairs.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {zones.map((zone, index) => (
            <motion.article
              key={zone.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.38, delay: index * 0.05 }}
              className="rounded-3xl border border-gray-100 bg-white p-6"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
                <zone.icon className="h-5 w-5" />
              </div>
              <h3 className="title-tight text-lg font-black text-[#0f172a]">{zone.title}</h3>
              <p className="mt-2 text-sm text-gray-500">Delai estime</p>
              <p className="mt-1 text-sm font-semibold text-[#006837]">{zone.eta}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
