/**
 * Content type contract for the whole site.
 *
 * All page copy lives in the other files in this folder (site.ts, research.ts,
 * publications.ts, about.ts) and is typed against these interfaces. Edit the data,
 * never the components. TypeScript will tell you if a field is missing.
 */

/** A known social/academic profile. `icon` selects a lucide icon in <SocialLinks>. */
export type SocialIcon =
  | "github"
  | "scholar"
  | "orcid"
  | "linkedin"
  | "twitter"
  | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface NavItem {
  label: string;
  href: string;
  /** Keep this item in the nav at phone width; the others drop out so the bar fits. */
  onPhone?: boolean;
}

/** A small institution/organization logo mark. */
export interface Logo {
  src: string;
  alt: string;
  /** Show this mark in a light single color in dark mode, for dark line art. */
  lightInDark?: boolean;
}

export interface SiteConfig {
  /** Full name, used in the hero and metadata. */
  name: string;
  /**
   * Canonical production URL, no trailing slash (e.g. "https://you.com"). Used for
   * absolute Open Graph / canonical metadata. Override at deploy time without editing
   * code by setting the NEXT_PUBLIC_SITE_URL environment variable.
   */
  url: string;
  /** One-line professional title. */
  title: string;
  /** Contact email (no mailto: prefix). */
  email: string;
  /** Plain-text summary for the meta description and link previews (no markup). */
  description: string;
  /** Photo at the top of the home page, at its natural aspect (intrinsic pixel size required). */
  portrait: { src: string; alt: string; width: number; height: number };
  /** Profile links rendered as an icon row in the hero and footer. */
  socials: SocialLink[];
  /** Primary nav destinations (left to right). */
  nav: NavItem[];
  /** Path to the CV PDF in /public. */
  cvHref: string;
}

export interface ResearchLink {
  /** e.g. "Preprint", "Code", "Poster". */
  label: string;
  href: string;
  /** Shorter label for the pill on home-page rows, when `label` is long. */
  short?: string;
  /** Optional citation or context for the link (e.g. "Donnery et al., 2026, Brain Stimulation"). */
  note?: string;
}

export interface ResearchEntry {
  /** Stable slug (also used as the React key). */
  id: string;
  title: string;
  /** Lab / institution, e.g. "UC Berkeley, Waller Lab". */
  affiliation?: string;
  /** Time span, e.g. "2024 – Present". */
  period?: string;
  /** One-paragraph description. */
  description: string;
  /** One or two sentences for the home-page row when `description` is longer. */
  summary?: string;
  /** Methods / tools, rendered as chips. */
  tags: string[];
  /** Optional small institution logo, shown above the title. */
  logo?: Logo;
  /** Optional image for the row (a render, figure, or diagram). Opens full size on click. */
  visual?: { src: string; alt: string; width: number; height: number };
  /** Optional photograph for the row, in the same slot as `visual`. Set one or the other. */
  photo?: { src: string; alt: string; width: number; height: number };
  /** Optional outbound links (paper, code, poster). */
  links?: ResearchLink[];
  /** Optional presentation video (lazy, click-to-play), shown on the row. */
  video?: { youtubeId: string; title: string };
}

export interface Author {
  name: string;
  /** Bold this author (you). */
  isMe?: boolean;
}

export type PublicationType =
  | "journal"
  | "conference"
  | "preprint"
  | "submitted"
  | "in-preparation"
  | "poster"
  | "talk"
  | "thesis";

export interface Publication {
  id: string;
  authors: Author[];
  title: string;
  /** Journal / conference / repository, or a short note for unpublished work. */
  venue?: string;
  year: number;
  type?: PublicationType;
  /** DOI without the https://doi.org/ prefix, e.g. "10.1101/2025.01.01.123456". */
  doi?: string;
  /** Direct link (arXiv, bioRxiv, PDF) if there is no DOI yet. */
  url?: string;
  /** Optional one sentence on the work, shown under the citation. */
  summary?: string;
  /** Optional BibTeX entry, shown in a collapsible block under the citation. */
  bibtex?: string;
}

export interface TimelineItem {
  /** e.g. "Expected May 2026" or "2023 – 2024". */
  period: string;
  /** Degree or role. */
  role: string;
  /** School or organization. */
  org: string;
  /** Optional supporting detail (honors, focus, advisor). */
  detail?: string;
  /** Optional small institution logo (e.g. on the education entry). */
  logo?: Logo;
  /** Optional advisors/professors for this role, shown as text links. */
  professors?: { name: string; href: string }[];
}

export interface AboutContent {
  /** Text after "Currently I am …". */
  currently: string;
  /** Text after "Previously, I was …". */
  previously: string;
  /** Optional graduation photo, at its natural aspect. */
  photo?: { src: string; alt: string; width: number; height: number };
  /** The degree; the Education section is built around exactly one entry. */
  education: TimelineItem;
  /** Brief trajectory: positions / labs over time. */
  experience: TimelineItem[];
  /** Research interests, one sentence rendered as prose. */
  interests: string;
  /** Awards / honors. Title is a link when `href` is set. */
  honors: { title: string; year: string; href?: string }[];
  /** Officer roles and service. */
  leadership: {
    period: string;
    role: string;
    org: string;
    logo: Logo;
    points: string[];
  }[];
  /** Optional personal closing: one line + a photo, shown at the foot of the home page. */
  personal?: {
    quote: string;
    photo: { src: string; alt: string; width: number; height: number; caption?: string };
  };
}
