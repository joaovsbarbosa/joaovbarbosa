import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import RsvpForm from "@/components/RsvpForm";
import { timelineEntries } from "@/data/timeline";

export default function VipPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />

      <Timeline entries={timelineEntries} />

      <section className="sticky top-0 z-20 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-accent-soft px-6 text-center">
        <p className="font-display text-3xl italic leading-snug text-foreground">
          Quero muito te ver lá!
        </p>
        <p className="mt-2 text-sm text-foreground/70">
          Confirma sua presença:
        </p>
        <RsvpForm />
      </section>
    </main>
  );
}
