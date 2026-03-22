"use client";

import { motion } from "framer-motion";
import StaggeredText from "@/components/ui/StaggeredText";

const testimonials = [
  {
    id: 1,
    name: "Kossi A.",
    role: "Commerçant à Lomé",
    text: "Biliv gere mes livraisons locales tous les jours. Service rapide, propre et tres fiable pour mes clients.",
    tag: "Client local",
  },
  {
    id: 2,
    name: "Marie-Claire D.",
    role: "Diaspora française — originaire de Lomé",
    text: "Depuis la diaspora, je peux lancer des achats et reexpeditions sans stress. Ma famille recoit tout rapidement au Togo.",
    tag: "Diaspora",
  },
  {
    id: 3,
    name: "Serge T.",
    role: "Directeur administratif, PME à Lomé",
    text: "Nos courses administratives sont externalisees chez Biliv SERVICES. Equipe reactive et execution B2B serieuse.",
    tag: "Entreprise",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
            Temoignages
          </p>
          <StaggeredText
            as="h2"
            text="Ils nous font confiance"
            className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Retours d&apos;experience de clients locaux, diaspora et entreprises.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-3xl border border-gray-100 bg-[#FBFBFD] p-6"
            >
              <span className="mb-4 inline-flex w-fit rounded-full bg-[#006837]/10 px-2.5 py-1 text-xs font-semibold text-[#006837]">
                {t.tag}
              </span>
              <p className="text-sm leading-relaxed text-gray-600">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-5 border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-[#0f172a]">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
