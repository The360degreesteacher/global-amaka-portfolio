import type { Video } from "./site";

/**
 * HOW TO EDIT A PROJECT
 * 1. Find it in `projects` below, or copy one and give it a new `slug`.
 * 2. Replace `null` or an empty list `[]` with real information.
 *    Anything left empty shows a labelled placeholder on the page.
 * 3. Put images in /public/images and refer to them as "/images/name.jpg".
 * 4. Change `status` to "published" when the case study is ready.
 *    Until then the page is labelled and hidden from search engines.
 */

export type PathwaySlug =
  | "organizations"
  | "k12-schools"
  | "curriculum-design"
  | "learning-platforms";

export type Pathway = {
  slug: PathwaySlug;
  title: string;
  line: string;
  detail: string;
  includes: string[];
};

export type ProjectImage = {
  src: string;
  /** Describe the image for people who cannot see it. */
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  pathway: PathwaySlug;
  /**
   * placeholder: the project itself is still to be chosen
   * in-progress: a real project whose case study is incomplete
   * published: ready for visitors
   */
  status: "placeholder" | "in-progress" | "published";
  /** Show on the homepage. */
  selected: boolean;
  summary: string;
  challenge: string | null;
  audience: string | null;
  role: string | null;
  designDecisions: { decision: string; reason: string }[];
  process: { stage: string; detail: string }[];
  solution: string | null;
  tools: string[];
  liveUrl: string | null;
  video: Video | null;
  /** The first image is also the cover. */
  images: ProjectImage[];
};

export const pathways: Pathway[] = [
  {
    slug: "organizations",
    title: "Organizations",
    line: "Workplace learning and simulations",
    detail: "People practise real decisions before the stakes are real.",
    includes: ["Corporate learning", "Workplace simulations"],
  },
  {
    slug: "k12-schools",
    title: "K–12 Schools",
    line: "Interactive curriculum experiences",
    detail: "Pupils explore, respond and create, not just read and recall.",
    includes: ["Interactive lessons", "Curriculum experiences"],
  },
  {
    slug: "curriculum-design",
    title: "Curriculum Design",
    line: "Learning journeys built with purpose",
    detail: "Outcomes, activities and assessment point the same way.",
    includes: ["Curriculum design", "Course design"],
  },
  {
    slug: "learning-platforms",
    title: "Learning Platforms",
    line: "Academies, tools and web applications",
    detail: "The platform supports the learning, never the reverse.",
    includes: ["Learning platforms", "AI-assisted web applications"],
  },
];

/** Every field a new project starts with. */
const empty = {
  challenge: null,
  audience: null,
  role: null,
  designDecisions: [],
  process: [],
  solution: null,
  tools: [],
  liveUrl: null,
  video: null,
  images: [],
} satisfies Partial<Project>;

export const projects: Project[] = [
  {
    ...empty,
    slug: "the360degrees-academy",
    title: "The360Degrees Academy",
    pathway: "learning-platforms",
    status: "in-progress",
    selected: true,
    summary: "The academy I founded and lead.",
    role: "Founder and Chief Learning Officer",
  },
  {
    ...empty,
    slug: "workplace-simulation",
    title: "Workplace simulation",
    pathway: "organizations",
    status: "placeholder",
    selected: true,
    summary: "Space for a corporate learning or simulation project.",
  },
  {
    ...empty,
    slug: "k12-interactive-experience",
    title: "K–12 interactive experience",
    pathway: "k12-schools",
    status: "placeholder",
    selected: true,
    summary: "Space for an interactive curriculum project.",
  },
  {
    ...empty,
    slug: "curriculum-project",
    title: "Curriculum project",
    pathway: "curriculum-design",
    status: "placeholder",
    selected: true,
    summary: "Space for a curriculum or course design project.",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getPathway = (slug: string) =>
  pathways.find((pathway) => pathway.slug === slug);

export const getProjectsByPathway = (slug: PathwaySlug) =>
  projects.filter((project) => project.pathway === slug);
