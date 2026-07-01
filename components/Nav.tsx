import Image from "next/image";
import { Yatra_One } from "next/font/google";

const yatraOne = Yatra_One({ subsets: ["devanagari"], weight: "400" });

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-cream-panel/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/the-sthaan-logo-and-assets/file_00000000cb307208a53a3b64186dbd66.png"
            alt="The Sthaan"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full"
          />
          <span className="text-xl text-ink">
            The <span className={`${yatraOne.className} text-ochre-strong`}>स्थान</span>
          </span>
        </div>
        <a
          href="#availability"
          className="inline-flex items-center justify-center rounded-full bg-ochre px-5 py-2 text-sm font-medium text-ink transition-transform hover:bg-ochre-strong active:scale-[0.98]"
        >
          Check Availability
        </a>
      </div>
    </header>
  );
}
