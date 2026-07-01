import Image from "next/image";
import { MapPin, Drop, Mountains, Bed } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";

const ITEMS = [
  { icon: MapPin, text: "2 minutes from Vashisht Village" },
  { icon: Drop, text: "3 minutes to the waterfall" },
  { icon: Mountains, text: "Mountain and valley views" },
  { icon: Bed, text: "Just a few rooms" },
];

export default function LocationAmenities() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-24">
      <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Close to everything. Far from the noise.
          </h2>
          <ul className="mt-8 flex flex-col gap-5">
            {ITEMS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-panel text-ochre-strong ring-1 ring-hairline">
                  <Icon size={20} />
                </span>
                <span className="text-ink">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/the-sthaan-photos/1782824511350.jpg"
            alt="Mountain view from a room at The Sthaan"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
