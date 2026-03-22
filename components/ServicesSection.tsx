"use client";

import { motion } from "framer-motion";
import { Bike, Building2, Globe, ShoppingBag } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

export default function ServicesSection() {
  const services = [
    {
      key: "livraison",
      title: "Livraison locale express",
      text: "Recuperation chez vous et livraison directe a vos clients a Lome et a l'interieur du pays. Concentrez-vous sur vos ventes.",
      icon: Bike,
    },
    {
      key: "courses",
      title: "Courses & Achats a la demande",
      text: "Achat pour votre compte (marche, quotidien, articles specifiques) et livraison. Gain de temps pour les locaux et la diaspora.",
      icon: ShoppingBag,
    },
    {
      key: "reexpedition",
      title: "Reexpedition Internationale",
      text: "Pont logistique entre le Togo et la diaspora. Achat local, reception et reexpedition vers l'etranger ou livraison au Togo.",
      icon: Globe,
    },
    {
      key: "coursiers",
      title: "Mise a disposition de coursiers pro.",
      text: "Pour entreprises et commerces. Livraisons regulieres, transport de documents, courses administratives.",
      icon: Building2,
    },
  ];

  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
            Services
          </p>
          <StaggeredText
            as="h2"
            text="Nos Solutions Logistiques Cles en Main"
            className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
            splitBy="word"
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Nos 4 piliers de service sont presentes de maniere egale et claire pour une lecture
            immediate, sur mobile comme sur desktop.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-3xl border border-gray-100 bg-[#FBFBFD] p-6"
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#006837] shadow-sm ring-1 ring-gray-100">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="title-tight text-lg font-black text-[#006837]">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{service.text}</p>
              <button
                type="button"
                className="mt-5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-500 transition-colors hover:text-[#006837]"
              >
                En savoir plus
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
