import HeroCarousel from "@/components/ui/HeroCarousel";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroCarousel />
      <section className="relative flex min-h-[50vh] flex-col items-center justify-center bg-background px-4 text-center">
        <h1 className="font-glacial text-6xl font-bold tracking-tight text-gold sm:text-8xl">
          ISPEAK
          <span className="block text-3xl text-gold-light sm:text-5xl">academy</span>
        </h1>
        <p className="mt-6 max-w-2xl font-segoe text-lg text-foreground/60">
          Empowering voices through expert training in English proficiency, public speaking, and corporate communication.
        </p>
      </section>
    </main>
  );
}
