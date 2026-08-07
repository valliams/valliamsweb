export type MvpPackageId = "starter" | "business" | "enterprise";

export type MvpPackage = {
  id: MvpPackageId;
  name: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  process: string[];
  highlighted?: boolean;
};

export const mvpPackages: MvpPackage[] = [
  {
    id: "starter",
    name: "MVP Starter",
    price: "$4,999",
    duration: "2–3 weeks",
    description: "Validate your idea with a focused core product.",
    features: [
      "Core functionality development",
      "Basic UI/UX design",
      "Responsive web application",
      "User authentication",
      "Basic dashboard",
      "Database setup",
      "1 month free support",
      "Source code delivery",
    ],
    process: [
      "Requirements gathering (2 days)",
      "UI/UX wireframing (3 days)",
      "Core development (10 days)",
      "Testing & deployment (3 days)",
    ],
  },
  {
    id: "business",
    name: "MVP Business",
    price: "$9,999",
    duration: "4–6 weeks",
    description: "A fuller MVP with integrations and admin tools.",
    highlighted: true,
    features: [
      "All Starter features",
      "Advanced UI/UX design",
      "Payment integration",
      "Admin panel",
      "Analytics dashboard",
      "API development",
      "Cloud deployment",
      "3 months free support",
      "Documentation included",
    ],
    process: [
      "Discovery & planning (1 week)",
      "Design & prototyping (1 week)",
      "Development & integration (3 weeks)",
      "Testing, optimization & launch (1 week)",
    ],
  },
  {
    id: "enterprise",
    name: "MVP Enterprise",
    price: "$24,999",
    duration: "6–10 weeks",
    description: "A larger MVP with roles, security, and scale in mind.",
    features: [
      "All Business features",
      "Custom design system",
      "Multiple user roles",
      "Advanced integrations",
      "Real-time features",
      "Performance optimization",
      "Multi-platform support",
      "AI/ML integration where useful",
      "6 months support",
      "Training & handover",
    ],
    process: [
      "Strategic consultation (1 week)",
      "Architecture & design (2 weeks)",
      "Development & integration (5 weeks)",
      "Testing, optimization & deployment (2 weeks)",
    ],
  },
];
