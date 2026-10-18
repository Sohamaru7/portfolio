// TODO: set `url` to the production domain before launch.
export type NavLink = {
  label: string;
  href: string;
};

export type Site = {
  name: string;
  role: string;
  description: string;
  url: string;
  email: string;
  github: string;
  linkedin: string;
  // Set when a real resume exists (e.g. "/resume.pdf" in public/); enables the resume links.
  resumeUrl?: string;
  nav: NavLink[];
};

export const site: Site = {
  name: "Soham Aru",
  role: "Frontend / UI Developer",
  description:
    "Frontend and UI developer building considered web interfaces, with a working understanding of the APIs, databases and systems behind them.",
  url: "http://localhost:3000",
  email: "sohamaru24@gmail.com",
  github: "https://github.com/Sohamaru7",
  linkedin: "https://www.linkedin.com/in/soham-aru-7ba51629b/",
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};
