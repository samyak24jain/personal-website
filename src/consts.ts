import type { Site, Metadata, Socials, NavItems } from "@types";

export const SITE: Site = {
  NAME: "Samyak Jain",
  LOCATION: "San Francisco Bay Area",
  EMAIL: "samyak24jain@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 4,
  NUM_PROJECTS_ON_HOMEPAGE: 5,
  // GoatCounter site code (the "xyz" in xyz.goatcounter.com). Leave empty to disable analytics.
  GOATCOUNTER_CODE: "",
  // Buttondown username for the email subscribe form. Leave empty to show RSS only.
  BUTTONDOWN_USERNAME: "",
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Samyak Jain — software engineer building agentic AI and ML systems. Writing, projects, and work.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "Notes on AI agents, evaluating models, and the things I build on weekends.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I shipped.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Things I've built, from research prototypes to weekend apps.",
};

export const PUBLICATIONS: Metadata = {
  TITLE: "Publications",
  DESCRIPTION: "Peer-reviewed papers and patents.",
};

export const PHOTOS_PAGE: Metadata = {
  TITLE: "Photos",
  DESCRIPTION: "Bird and wildlife photography by Samyak Jain.",
};

export const NAV: NavItems = [
  { LABEL: "about", HREF: "/" },
  { LABEL: "work", HREF: "/work" },
  { LABEL: "blog", HREF: "/blog" },
  { LABEL: "projects", HREF: "/projects" },
  { LABEL: "publications", HREF: "/publications" },
  { LABEL: "photos", HREF: "/photos" },
];

export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/samyak24jain",
    ICON: "github",
  },
  {
    NAME: "LinkedIn",
    HREF: "https://www.linkedin.com/in/samyak24jain",
    ICON: "linkedin",
  },
  {
    NAME: "Google Scholar",
    HREF: "https://scholar.google.com/citations?hl=en&user=x7fpLDUAAAAJ",
    ICON: "scholar",
  },
  {
    NAME: "Email",
    HREF: `mailto:${SITE.EMAIL}`,
    ICON: "email",
  },
  {
    NAME: "RSS feed",
    HREF: "/rss.xml",
    ICON: "rss",
  },
];
