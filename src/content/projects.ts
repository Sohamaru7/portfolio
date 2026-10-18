// Every claim here was checked against the project's repository on 2026-10-18.
// Keep it that way: update from the source, never from memory.

export type ProjectLink = {
  label: string;
  href: string;
};

export type CaseStudySection = {
  heading: string;
  body: string | string[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  status: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  caseStudy: CaseStudySection[];
};

export const teamEfficiency: Project = {
  slug: "team-efficiency",
  index: "01",
  title: "Team Efficiency Measure",
  kind: "Full-stack web application",
  status: "Working prototype · not production-ready",
  summary:
    "A FastAPI and PostgreSQL system for tracking tasks, daily updates and deadlines, with formula-based team analytics and an optional AI assistant that can only act through approval-gated tools.",
  stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Chart.js", "Anthropic API", "pytest"],
  links: [
    { label: "Source on GitHub", href: "https://github.com/Sohamaru7/Team-Efficiency-Measure" },
  ],
  caseStudy: [
    {
      heading: "Problem",
      body: "Managers need to see workload, deadline risk and delivery progress across a team, and to trust where those numbers come from.",
    },
    {
      // TODO: confirm wording; the repository's commit history has a single author.
      heading: "My role",
      body: "Designed and built the application end to end: data model, API, analytics, interface and test suite.",
    },
    {
      heading: "Approach",
      body: "A FastAPI app with one router per resource and a separate service layer. SQLAlchemy models with Alembic migrations, Pydantic schemas, JWT login with three roles (employee, manager, admin), and a server-rendered Bootstrap interface with Chart.js.",
    },
    {
      heading: "Key decisions",
      body: [
        "Efficiency scores are a documented weighted formula, not a model. Missing data is excluded and the remaining weights renormalised, rather than counted as zero.",
        "The AI assistant never computes a metric. It answers through fixed read-only tools that call the same analytics as the dashboard, and anything that changes task or employee data waits for a manager's approval.",
        "Email context can explain why a task is late, but is never used as a productivity measure.",
        "CSV and XLSX import validates and previews before anything is written.",
        "A one-command demo mode runs on a disposable SQLite database with seeded sample data.",
      ],
    },
    {
      heading: "Status and limitations",
      body: [
        "The test suite (466 tests) runs on in-memory SQLite; the app has not been verified against a real PostgreSQL instance.",
        "No refresh tokens, and rate limiting is in-memory and single-process.",
        "Notifications are recorded but not delivered, and detection thresholds are fixed constants.",
      ],
    },
    {
      heading: "Next",
      body: "Run the migrations against real PostgreSQL, add refresh tokens and a shared rate-limit store, and make detection thresholds configurable per team.",
    },
  ],
};

export const carRecognition: Project = {
  slug: "car-recognition",
  index: "02",
  title: "Car Recognition",
  kind: "Computer vision · mobile",
  status: "Early stage · Phase 0 complete",
  summary:
    "A planned mobile app that identifies a car's make and model from a photo, for a small, documented set of supported models, and answers “unknown” instead of forcing a guess.",
  stack: ["PyTorch", "torchvision", "FastAPI", "Expo"],
  links: [{ label: "Source on GitHub", href: "https://github.com/Sohamaru7/Priority" }],
  // TODO: add the earlier ResNet50 training/inference experiments once that code is attached.
  caseStudy: [
    {
      heading: "Problem",
      body: "Point a phone at a car and learn what it is. The intended answer is a make and model for supported cars, and an honest “unknown” for everything else.",
    },
    {
      heading: "Planned architecture",
      body: "An Expo mobile app sends the photo to a FastAPI service, which runs a PyTorch image classifier and returns the prediction.",
    },
    {
      heading: "Data",
      body: "A selected subset of the Stanford Cars dataset. Its licence is non-commercial, so the project is too. The supported class list will be documented before training starts.",
    },
    {
      heading: "Done so far",
      body: "A reproducible Windows environment (Python 3.12, PyTorch with CUDA 12.6) with tests that check the core imports and confirm a matrix multiply on the GPU matches the CPU result. Developed on a 4 GB GTX 1650.",
    },
    {
      heading: "Still to build",
      body: ["Dataset subset and class list", "Model training and evaluation", "Unknown-class handling", "Inference API", "Mobile app"],
    },
  ],
};

// Internship work. Internal NPCIL code, screenshots, data and infrastructure are never shown here.
export const ames: Project = {
  slug: "ames",
  index: "03",
  title: "Annual Medical Examination System",
  kind: "Internship · NPCIL",
  status: "Internship experience · independent rebuild",
  summary:
    "As an intern at NPCIL I work on its Annual Medical Examination System, a PHP and MySQL application for managing employees' yearly medical examinations. Alongside the internship I rebuilt it independently, using only fictional data, to understand it end to end.",
  stack: ["PHP 8", "MySQL 8", "PDO", "Bootstrap"],
  links: [],
  caseStudy: [
    {
      heading: "Purpose",
      body: "Employees go through an annual medical examination. The system tracks who is due, schedules exams, records results and fitness outcomes, and reports on them for HR and medical staff.",
    },
    {
      // TODO: describe the specific internship tasks you are cleared to share.
      heading: "At NPCIL",
      body: "PHP and MySQL development on the existing system: learning how an established codebase, its data and its users' constraints fit together before changing anything.",
    },
    {
      heading: "The rebuild",
      body: "Plain PHP 8 and MySQL 8 with no framework: one self-contained page per screen, inline SQL through PDO prepared statements, and role checks at the top of every page.",
    },
    {
      heading: "Key decisions",
      body: [
        "Clinical detail (vitals, investigations, remarks) is limited to admins and medical officers. For HR, the history report doesn't even query those columns.",
        "A strict Content Security Policy with no inline JavaScript, and a least-privilege database user for the app.",
        "Passwords are stored as bcrypt hashes; the demo seeder refuses to run against any database not named as a demo.",
      ],
    },
    {
      heading: "Limitations",
      body: "There is no automated test suite; checks are syntax linting and a preflight script for the environment and schema.",
    },
  ],
};

// Verified from the rebuild's requireRole() checks.
export const amesAccess = {
  roles: ["Admin", "HR", "Medical Officer"],
  rows: [
    { area: "Employee records", access: ["Edit", "Edit", "View"] },
    { area: "Exam schedules", access: ["Edit", "View", "Edit"] },
    { area: "Medical records", access: ["Edit", "Outcome only", "Edit"] },
    { area: "Reports", access: ["Full", "Outcome only", "Full"] },
  ],
} as const;
