"use client";

import { motion } from "framer-motion";
import { MessageCircle, Route, Truck } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const steps = [
  {
    title: "Vous contactez Biliv",
    text: "Un message WhatsApp suffit pour decrire votre besoin et votre urgence.",
    icon: MessageCircle,
  },
  {
    title: "Biliv execute",
    text: "Nous affectons le bon service: livraison, courses, reexpedition ou coursier dedie.",
    icon: Route,
  },
  {
    title: "Vous suivez et recevez",
    text: "Suivi simple, confirmation claire et livraison finalisee sans friction.",
    icon: Truck,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          Comment ca marche
        </p>
        <StaggeredText
          as="h2"
          text="Un process ultra simple en 3 etapes"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.42, delay: index * 0.06 }}
              className="rounded-3xl border border-gray-100 bg-[#FBFBFD] p-6"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#006837]/10 text-[#006837]">
                <step.icon className="h-5 w-5" />
              </div>
              <h3 className="title-tight text-lg font-black text-[#0f172a]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{step.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
