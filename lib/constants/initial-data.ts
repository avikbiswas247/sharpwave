export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image_url: string;
  year: string;
  featured: boolean;
  sort_order: number;
  tags: string[];
}

export interface Service {
  id: string;
  index: string;
  title: string;
  short_description: string;
  full_description: string;
  deliverables: string[];
  icon_key: "development" | "branding" | "motion" | "ai";
  sort_order: number;
}

export interface Metric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description?: string;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  company: string;
  quote: string;
  avatar_url: string;
  sort_order: number;
}

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "NEBULA",
    slug: "nebula",
    category: "Digital Experience",
    description: "An immersive digital exhibition platform blending real-time volumetric rendering with computational audio.",
    image_url: "/projects/nebula.svg",
    year: "2026",
    featured: true,
    sort_order: 1,
    tags: ["R3F", "WebGL", "Audio Reactive"],
  },
  {
    id: "proj-2",
    title: "ECHO",
    slug: "echo",
    category: "Brand Identity",
    description: "Monolithic identity and generative visual system for an autonomous aerospace intelligence laboratory.",
    image_url: "/projects/echo.svg",
    year: "2025",
    featured: true,
    sort_order: 2,
    tags: ["Identity", "Design System", "Motion"],
  },
  {
    id: "proj-3",
    title: "VORTEX",
    slug: "vortex",
    category: "Motion Design",
    description: "Kinetic brand campaign and procedural film title sequence exploring topological particle distortions.",
    image_url: "/projects/vortex.svg",
    year: "2025",
    featured: true,
    sort_order: 3,
    tags: ["Kinetic", "CGI", "Direction"],
  },
  {
    id: "proj-4",
    title: "LUMEN",
    slug: "lumen",
    category: "Web Development",
    description: "High-performance editorial commerce ecosystem engineered with micro-interactions and sub-millisecond page transitions.",
    image_url: "/projects/lumen.svg",
    year: "2026",
    featured: true,
    sort_order: 4,
    tags: ["Next.js", "Fullstack", "Performance"],
  },
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: "srv-1",
    index: "01",
    title: "DEVELOPMENT",
    short_description: "Precision web platforms, custom 3D web applications, and high-frequency digital architecture.",
    full_description: "We architect scalable, fault-tolerant digital applications using Next.js, WebGL, WebGPU, and modern cloud infrastructure. Every line of code is structured for performance, accessibility, and longevity.",
    deliverables: ["Creative WebGL/R3F Apps", "Fullstack Next.js Systems", "High-Performance APIs", "Design Engineering"],
    icon_key: "development",
    sort_order: 1,
  },
  {
    id: "srv-2",
    index: "02",
    title: "BRANDING",
    short_description: "Monolithic visual identities, geometric design systems, and digital-first brand ecosystems.",
    full_description: "From kinetic typography to bespoke architectural guidelines, we build cohesive identity languages that establish instant authority and memorability in technology markets.",
    deliverables: ["Visual Identity Systems", "Design Systems & Tokens", "Brand Strategy", "Typography & Art Direction"],
    icon_key: "branding",
    sort_order: 2,
  },
  {
    id: "srv-3",
    index: "03",
    title: "MOTION",
    short_description: "Fluid physics, procedural motion graphics, and cinematic micro-interactions that captivate.",
    full_description: "Motion is not decoration; it is storytelling and spatial feedback. We choreograph interfaces with physics-based micro-interactions, scroll narratives, and procedural 3D sequences.",
    deliverables: ["UI/UX Motion Systems", "Procedural 3D Animations", "Kinetic Typography", "Interactive Storytelling"],
    icon_key: "motion",
    sort_order: 3,
  },
  {
    id: "srv-4",
    index: "04",
    title: "AI SOLUTIONS",
    short_description: "Intelligent agent systems, generative interfaces, and autonomous computational workflows.",
    full_description: "We integrate next-generation AI models into human-centered software architectures. From generative visual synthesis to custom cognitive workflows and real-time inference.",
    deliverables: ["Generative UI/UX", "Agentic Workflow Systems", "Custom ML Model Integration", "Cognitive Interfaces"],
    icon_key: "ai",
    sort_order: 4,
  },
];

export const INITIAL_METRICS: Metric[] = [
  {
    id: "met-1",
    label: "PROJECTS",
    value: 120,
    suffix: "+",
    description: "Digital experiences deployed worldwide",
    sort_order: 1,
  },
  {
    id: "met-2",
    label: "CLIENTS",
    value: 80,
    suffix: "+",
    description: "Visionary companies and founders",
    sort_order: 2,
  },
  {
    id: "met-3",
    label: "COUNTRIES",
    value: 25,
    suffix: "+",
    description: "Global reach across 4 continents",
    sort_order: 3,
  },
  {
    id: "met-4",
    label: "YEARS",
    value: 5,
    suffix: "+",
    description: "Pushing creative boundaries",
    sort_order: 4,
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "tst-1",
    client_name: "Elena Rostova",
    client_role: "VP of Product",
    company: "Aetheric Labs",
    quote: "SharpWave transformed our ideas into a stunning digital experience. Their creativity and precision are unmatched.",
    avatar_url: "/testimonials/elena.jpg",
    sort_order: 1,
  },
  {
    id: "tst-2",
    client_name: "Marcus Vance",
    client_role: "Founding Partner",
    company: "Synthetix Capital",
    quote: "Working with SharpWave felt like collaborating with a research laboratory. The architectural rigour and visual finesse they brought to our launch redefined our market position.",
    avatar_url: "/testimonials/marcus.jpg",
    sort_order: 2,
  },
  {
    id: "tst-3",
    client_name: "Dr. Kenji Sato",
    client_role: "Chief Creative Officer",
    company: "Hyperion Dynamics",
    quote: "They don't just build websites; they craft kinetic digital sculptures that respect performance and communicate brand authority effortlessly.",
    avatar_url: "/testimonials/kenji.jpg",
    sort_order: 3,
  },
];
