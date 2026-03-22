"use client";

import { motion } from "framer-motion";
import { Building, FileText, Pill, Store } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const sectors = [
  { title: "E-commerce", icon: Store },
  { title: "PME et bureaux", icon: Building },
  { title: "Pharmacies", icon: Pill },
  { title: "Documents admin", icon: FileText },
];

export default function SectorsSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          Secteurs servis
        </p>
        <StaggeredText
          as="h2"
          text="Solutions B2B adaptees a chaque activite"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {sectors.map((sector, index) => (
            <motion.article
              key={sector.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="rounded-3xl border border-gray-100 bg-[#FBFBFD] p-5 text-center"
            >
              <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
                <sector.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-[#0f172a]">{sector.title}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
