"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDot, PackageCheck, Truck } from "lucide-react";
import StaggeredText from "@/components/ui/StaggeredText";

const flow = [
  { label: "Commande confirmee", icon: CircleDot },
  { label: "En preparation", icon: PackageCheck },
  { label: "En route", icon: Truck },
  { label: "Livree", icon: CheckCircle2 },
];

export default function TrackingSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          Transparence
        </p>
        <StaggeredText
          as="h2"
          text="Suivi simple et lisible a chaque etape"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />

        <div className="mt-10 rounded-3xl border border-gray-100 bg-[#FBFBFD] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {flow.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="relative rounded-2xl border border-gray-100 bg-white p-4"
              >
                <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#006837]/10 text-[#006837]">
                  <step.icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-[#0f172a]">{step.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
