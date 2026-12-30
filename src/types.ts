export type Site = {
  NAME: string;
  EMAIL: string;
  NUM_POSTS_ON_HOMEPAGE: number;
  LOCATION: string;
  NUM_PROJECTS_ON_HOMEPAGE: number;
  GOATCOUNTER_CODE: string;
  BUTTONDOWN_USERNAME: string;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type IconName = "github" | "linkedin" | "scholar" | "email" | "rss" | "instagram" | "globe" | "play" | "paper";

export type Socials = {
  NAME: string;
  HREF: string;
  ICON: IconName;
}[];

export type NavItems = {
  LABEL: string;
  HREF: string;
}[];
