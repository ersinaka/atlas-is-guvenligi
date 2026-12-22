import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/catalog";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(
        "Merhaba Atlas İş Güvenliği, ürünleriniz ve kurumsal teklif hakkında bilgi almak istiyorum."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-lg shadow-emerald-900/25 transition-all print:hidden"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline">WhatsApp Destek</span>
    </a>
  );
}
