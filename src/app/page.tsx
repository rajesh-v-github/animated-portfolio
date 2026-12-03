import { About } from "@/components/sections/about";
import { Competencies } from "@/components/sections/competencies";
import { Contact } from "@/components/sections/contact";
import { Dashboard } from "@/components/sections/dashboard";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Metrics />
      <About />
      <Competencies />
      <Experience />
      <Projects />
      <Dashboard />
      <Testimonials />
      <Education />
      <Contact />
    </>
  );
}
