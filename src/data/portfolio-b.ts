/**
 * Site B content configuration.
 *
 * Keep this file independent from Site A. Once the second resume and cinematic
 * specifications are available, add the profile, experience, projects, skills,
 * education, contact details, and theme tokens here.
 */
export const portfolioB = {
  id: "b" as const,
  name: "Portfolio B",
  title: "Portfolio B | Cinematic Profile",
  description:
    "A second cinematic portfolio experience. Profile content and resume details will be added here.",
  themeColor: "#050816",
  status: {
    resumeAdded: false,
    cinematicSpecsAdded: false,
  },
  theme: {
    background: "#050816",
    surface: "#0B1228",
    primary: "#22D3EE",
    secondary: "#818CF8",
    accent: "#C084FC",
    text: "#E2E8F0",
    mutedText: "#94A3B8",
  },
};
