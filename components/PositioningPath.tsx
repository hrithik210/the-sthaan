import { MapPin, PersonSimpleWalk, Tree, Drop, House } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";

const NODES = [
  { icon: MapPin, label: "Vashisht Village", line: "Busy. Loud. Full of noise." },
  { icon: PersonSimpleWalk, label: "2 min walk", line: "Leave the noise behind." },
  { icon: Tree, label: "Keep going", line: "The air gets lighter." },
  { icon: Drop, label: "The waterfall", line: "You're close. Peace is nearby." },
  { icon: House, label: "You are here", line: "Welcome home." },
];

export default function PositioningPath() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10 md:py-24">
      <h2 className="max-w-xl font-display text-3xl text-ink md:text-4xl">
        Not Everyone Finds This Place.
      </h2>

      <div className="relative mt-16 flex flex-col gap-10 md:flex-row md:justify-between md:gap-4">
        <div
          aria-hidden
          className="absolute left-[6%] right-[6%] top-6 hidden h-px bg-hairline md:block"
        />
        {NODES.map((node, i) => {
          const Icon = node.icon;
          return (
            <Reveal
              key={node.label}
              delay={i * 0.1}
              className="relative flex items-start gap-4 md:flex-1 md:flex-col md:items-center md:gap-3 md:text-center"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream text-ochre-strong ring-1 ring-hairline">
                <Icon size={22} />
              </div>
              <div>
                <p className="font-medium text-ink">{node.label}</p>
                <p className="mt-0.5 text-sm text-muted">{node.line}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-16 text-center font-display text-xl text-ink/80 md:text-2xl">
        A Hidden Stay. A Peaceful Way.
      </p>
    </section>
  );
}
