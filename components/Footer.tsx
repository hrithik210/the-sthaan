import Image from "next/image";
import { WhatsappLogo, Phone, MapPin } from "@phosphor-icons/react/ssr";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center sm:px-10">
        <Image
          src="/the-sthaan-logo-and-assets/file_00000000cb307208a53a3b64186dbd66.png"
          alt="The Sthaan"
          width={64}
          height={64}
          className="h-16 w-16 rounded-full"
        />
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
          <a
            href="https://wa.me/918626804674"
            className="inline-flex items-center gap-2 text-cream/90 transition-colors hover:text-cream"
          >
            <WhatsappLogo size={20} />
            +91 86268 04674
          </a>
          <a
            href="tel:+918626804674"
            className="inline-flex items-center gap-2 text-cream/90 transition-colors hover:text-cream"
          >
            <Phone size={20} />
            Call
          </a>
        </div>
        <p className="flex items-center gap-2 text-sm text-cream/70">
          <MapPin size={16} />
          Vashisht, Manali, Himachal Pradesh
        </p>
      </div>
    </footer>
  );
}
