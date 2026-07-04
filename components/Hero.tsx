import Image from "next/image";
import HeroMotion from "@/components/HeroMotion";
import { HERO } from "@/lib/photos";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden">
      <Image
        src={HERO}
        alt="The Sthaan at dusk, above the Beas valley"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/35 to-transparent" />

      <div className="relative flex min-h-[100dvh] items-center px-6 sm:px-10 lg:px-16">
        <HeroMotion>
          <div className="max-w-lg">
            <p className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-cream/85 sm:text-sm">
              <span aria-hidden="true">📍</span>
              Vashisht · Manali, Himachal Pradesh
            </p>
            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-cream md:text-6xl lg:text-7xl">
              Sleep Where The Noise Ends.
            </h1>
            <p className="mt-6 max-w-md text-base text-cream/90 md:text-lg">
              A hidden homestay above Vashisht Village, Manali. A few
              minutes from a waterfall, worlds away from the noise.
            </p>
            <a
              href="#availability"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-ochre px-6 py-3 text-sm font-medium text-ink transition-transform hover:bg-ochre-strong active:scale-[0.98]"
            >
              Check Availability
            </a>
          </div>
        </HeroMotion>
      </div>
    </section>
  );
}
