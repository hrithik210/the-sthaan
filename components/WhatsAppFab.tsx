import { WhatsappLogo } from "@phosphor-icons/react/ssr";

const MESSAGE = "Hi! I'd like to know about availability at The Sthaan.";
const HREF = `https://wa.me/918626804674?text=${encodeURIComponent(MESSAGE)}`;

export default function WhatsAppFab() {
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      /* ponytail: WhatsApp brand green (#25D366) is a deliberate exception to the
         one-accent (ochre) lock — it's a recognized WhatsApp affordance, not a site accent */
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 active:scale-95 [.lightbox-open_&]:invisible"
    >
      <WhatsappLogo size={30} weight="fill" />
    </a>
  );
}
