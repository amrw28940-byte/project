import { FaWhatsapp } from "react-icons/fa";
import { CONSULT_MESSAGE, whatsappLink } from "@/lib/nav";

/**
 * زر واتساب عائم — بدون JavaScript على المتصفح.
 * (كان فيه روابط إنستجرام ويوتيوب بتشاور على "#"، فاتشالت.)
 */
export default function FloatingSocials() {
  return (
    <a
      href={whatsappLink(CONSULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="group fixed bottom-5 end-5 z-40 grid size-14 place-items-center rounded-full bg-brand-400 text-night-950 shadow-[0_12px_40px_-8px_rgb(52_211_153/0.8)] ring-4 ring-night-950/10 transition-transform duration-300 hover:scale-105 sm:bottom-7 sm:end-7"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand-400/40 [animation-duration:2.4s]" />
      <FaWhatsapp aria-hidden className="relative size-7" />
    </a>
  );
}
