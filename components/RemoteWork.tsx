import { Laptop } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/Reveal";

export default function RemoteWork() {
  return (
    <section className="border-y border-hairline bg-cream-panel">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 py-12 text-center sm:flex-row sm:justify-center sm:gap-4 sm:py-10">
        <Laptop size={24} className="text-ochre-strong" />
        <p className="text-ink">
          Good wifi and quiet corners, for the days you need to get some
          work done too.
        </p>
      </Reveal>
    </section>
  );
}
