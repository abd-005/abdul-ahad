import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Marquee />
    </main>
  );
}
