const createProjectImage = (title, colorA, colorB) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${colorA}" />
          <stop offset="100%" stop-color="${colorB}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)" />
      <g opacity="0.14" stroke="white" fill="none">
        <path d="M80 500 L250 300 L390 390 L560 210 L720 340" stroke-width="16" />
        <path d="M130 460 L130 310 L270 310 L270 460 Z" stroke-width="10" />
        <path d="M320 460 L320 250 L500 250 L500 460 Z" stroke-width="10" />
        <path d="M560 460 L560 170 L700 170 L700 460 Z" stroke-width="10" />
      </g>
      <g fill="white" opacity="0.9">
        <text x="64" y="100" font-family="Arial, sans-serif" font-size="54" font-weight="700">${title}</text>
        <text x="64" y="146" font-family="Arial, sans-serif" font-size="22" opacity="0.72">Civora Designs Portfolio Concept</text>
      </g>
      <rect x="64" y="442" width="182" height="14" rx="7" fill="white" opacity="0.7" />
      <rect x="64" y="472" width="130" height="14" rx="7" fill="white" opacity="0.35" />
    </svg>
  `)}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    title: "2D Planning",
    description:
      "Smart, practical floor plans optimized for real-world construction.",
  },
  {
    title: "3D Elevation & Rendering",
    description:
      "Modern, client-impressing visuals that bring ideas to life.",
  },
  {
    title: "Complete Design Solutions",
    description:
      "End-to-end design support from concept to presentation.",
  },
];

export const features = [
  "Built for civil engineers",
  "Budget-optimized designs",
  "Fast turnaround time",
  "Client-winning visuals",
  "Scalable for any project size",
];

export const portfolioProjects = [
  {
    title: "Budget House",
    description: "Efficient planning with an elevated look for value-first projects.",
    image: createProjectImage("Budget House", "#1e293b", "#2563eb"),
  },
  {
    title: "Modern House",
    description: "Sharp facade lines and airy interior logic for urban clients.",
    image: createProjectImage("Modern House", "#111827", "#0f766e"),
  },
  {
    title: "Duplex",
    description: "Dual-family layout crafted for privacy, function, and appeal.",
    image: createProjectImage("Duplex", "#172554", "#7c3aed"),
  },
  {
    title: "Small Villa",
    description: "Compact footprint with premium elevation language and flow.",
    image: createProjectImage("Small Villa", "#0f172a", "#f59e0b"),
  },
  {
    title: "Luxury Villa",
    description: "Large-format concept with high-end presentation-ready visuals.",
    image: createProjectImage("Luxury Villa", "#111827", "#b45309"),
  },
  {
    title: "Contemporary Home",
    description: "Balanced materials and clean geometry for modern buyers.",
    image: createProjectImage("Contemporary Home", "#082f49", "#3b82f6"),
  },
];

export const steps = [
  "Share your requirements",
  "We design based on your needs",
  "You present and win the client",
  "Build with confidence",
];

export const pricingFactors = [
  {
    title: "Project Size",
    description: "Pricing scales with total area and planning scope.",
  },
  {
    title: "Design Complexity",
    description: "Unique layouts, facade detailing, and project ambition matter.",
  },
  {
    title: "Level of Visualization",
    description: "2D-only, exterior views, or fully polished visual presentations.",
  },
  {
    title: "Custom Requirements",
    description: "Special revisions, branding, and presentation needs are included here.",
  },
];

export const inclusions = [
  "Smart, budget-optimized design",
  "Modern and practical layouts",
  "High-quality 2D plans",
  "Professional 3D visualization",
  "Client-ready presentation",
  "Design support until finalization",
];

export const testimonials = [
  {
    quote: "Civora helped me close more clients with better designs.",
    role: "Civil Engineer",
  },
  {
    quote: "Their visuals made my project presentations feel premium and convincing.",
    role: "Residential Contractor",
  },
  {
    quote: "Fast turnaround and smart layouts gave us a strong edge in meetings.",
    role: "Builder & Developer",
  },
];
