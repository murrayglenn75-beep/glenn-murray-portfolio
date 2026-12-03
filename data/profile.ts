export const profile = {
  name: "Glenn Murray",
  headline: "AI Product Engineer",
  seoTitle: "Glenn Murray | AI Product Engineer in Ireland",
  location: "Ireland",
  nationality: "Irish / EU Citizen",
  languages: ["Native English", "Basic Portuguese"],
  availability: "open to hybrid or remote roles",
  summary: "AI product engineer in Ireland with an industrial engineering and AI evaluation background. Explore agent security and full-stack product case studies.",
  introduction: "My background in Industrial and Systems Engineering enables me to combine systems thinking, process optimisation, and software engineering to build trustworthy AI applications that solve real operational problems.",
};

export const locationAndAvailability = `${profile.location} · ${profile.availability}`;

export const primaryContactEmail = "murrayglenn75@gmail.com";

export const contactDetails = [
  { label: "Email", value: primaryContactEmail, href: `mailto:${primaryContactEmail}` },
  { label: "LinkedIn", value: "linkedin.com/in/glenn-patrick-murray", href: "https://www.linkedin.com/in/glenn-patrick-murray" },
  { label: "GitHub", value: "github.com/murrayglenn75-beep", href: "https://github.com/murrayglenn75-beep" },
] as const;

export const engineeringPrinciples = [
  "Deterministic before generative.",
  "AI should explain decisions, not invent facts.",
  "Production software requires measurable validation.",
  "Engineering starts with understanding the business system.",
  "Process redesign creates more value than automating broken workflows.",
  "Acceptance tests define correctness.",
  "Traceability matters more than complexity.",
  "Simplicity is a competitive advantage.",
];