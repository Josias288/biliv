"use client";

import { MessageCircle } from "lucide-react";

export default function StickyWhatsAppBar() {
  return (
    <div className="fixed inset-x-0 bottom-3 z-50 px-4 md:hidden">
      <a
        href="https://wa.me/22897873737?text=Bonjour%20Biliv%2C%20je%20souhaite%20demarrer%20une%20expedition."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-full bg-[#006837] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_35px_rgba(0,104,55,0.28)]"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp: +228 97 87 37 37
      </a>
    </div>
  );
}
