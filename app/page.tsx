import { Scene } from "@/components/three/Scene";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Metrics } from "@/components/sections/Metrics";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

import { getProjects } from "@/lib/repositories/project.repository";
import { getServices } from "@/lib/repositories/service.repository";
import { getMetrics } from "@/lib/repositories/metric.repository";
import { getTestimonials } from "@/lib/repositories/testimonial.repository";

export const revalidate = 60; // ISR revalidation

export default async function Home() {
  const [projects, services, metrics, testimonials] = await Promise.all([
    getProjects(),
    getServices(),
    getMetrics(),
    getTestimonials(),
  ]);

  return (
    <main className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/*
        ONE PERSISTENT REACT THREE FIBER CANVAS
        Mounts once for the entire application and coordinates all 3D geometry seamlessly
      */}
      <Scene />

      {/* Navigation Header */}
      <Navbar />

      {/* Coordinated DOM Sections */}
      <div className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Services services={services} />
        <Portfolio projects={projects} />
        <Process />
        <Metrics metrics={metrics} />
        <Testimonials testimonials={testimonials} />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
