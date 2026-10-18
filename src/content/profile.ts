// About, experience and skills. Same rule as projects.ts: only what the repos or Soham confirmed.

export type Milestone = {
  date: string;
  dateTime: string;
  title: string;
  org: string;
  body: string;
  current?: boolean;
  href?: string;
};

// Newest first. Project dates come from each repository's git history.
export const milestones: Milestone[] = [
  {
    date: "Jul 2026 — Dec 2026",
    dateTime: "2026-07-06",
    title: "Intern",
    org: "NPCIL · IT Department, Software Development Section",
    // TODO: add specific responsibilities once cleared for public description.
    body: "Software development on the Annual Medical Examination System, a PHP and MySQL application: working inside an existing codebase and database, within the constraints of an internal system. Internal work is not shown publicly.",
    current: true,
  },
  {
    date: "Oct 2026",
    dateTime: "2026-10",
    title: "Car Recognition, Phase 0",
    org: "Personal project",
    body: "Set up a reproducible PyTorch and CUDA environment, with tests that confirm real GPU execution, ahead of dataset and model work.",
    href: "#car-recognition-title",
  },
  {
    date: "Oct 2026",
    dateTime: "2026-10",
    title: "AMES rebuild",
    org: "Independent, alongside the internship",
    body: "Rebuilt the examination system from scratch in plain PHP and MySQL with fictional data, to understand its roles, data and reporting end to end.",
    href: "#ames-title",
  },
  {
    date: "Aug — Sep 2026",
    dateTime: "2026-08",
    title: "Team Efficiency Measure",
    org: "Personal project",
    body: "Built a FastAPI and PostgreSQL application with role-based access, formula-based analytics and an approval-gated AI assistant, covered by a pytest suite.",
    href: "#team-efficiency-title",
  },
];

export type SkillGroup = {
  title: string;
  skills: string[];
  evidence: string;
};

// Lead group gets the large treatment; every entry is used in a project on this site.
export const frontendSkills: SkillGroup = {
  title: "Frontend",
  skills: [
    "HTML & CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Responsive, accessible UI",
  ],
  evidence: "This site · Team Efficiency interface",
};

export const skillGroups: SkillGroup[] = [
  {
    // TODO: add Figma here once there is design work to point to.
    title: "UI & design",
    skills: ["Design tokens", "Reusable components", "Bootstrap"],
    evidence: "This site's design system · AMES · Team Efficiency",
  },
  {
    title: "Backend & APIs",
    skills: ["Python", "FastAPI", "PHP 8", "REST APIs", "JWT auth & role-based access"],
    evidence: "Team Efficiency · AMES rebuild",
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "SQLAlchemy & Alembic", "SQLite"],
    evidence: "AMES rebuild · Team Efficiency",
  },
  {
    title: "AI & ML",
    skills: ["Anthropic API (tool use)", "PyTorch", "torchvision"],
    evidence: "Team Efficiency assistant · Car Recognition (early stage)",
  },
  {
    title: "Tools",
    skills: ["Git & GitHub", "pytest", "Docker"],
    evidence: "All projects",
  },
];
