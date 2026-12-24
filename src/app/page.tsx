import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { About, Blog, Contact, Experience, ProjectsPreview, Skills } from "@/components/site/Sections";
import { VideoResume } from "@/components/site/VideoResume";
import { XRay } from "@/components/site/XRay";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <ProjectsPreview />
      <Blog />
      <XRay />
      <VideoResume />
      <Contact />
    </main>
  );
}
