/**
 * Site-wide details. Anything set to `null` shows a labelled placeholder
 * instead of a link, so the site never contains a dead link.
 */

export type Video =
  /** A file in /public, e.g. "/video/intro.mp4". Captions are a .vtt file. */
  | { kind: "file"; src: string; captions?: string; poster?: string }
  /** An embed address, e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID" */
  | { kind: "embed"; src: string };

export const site = {
  name: "Global Amaka",
  role: "Instructional Designer",
  headline: "I design learning people can experience, practise and apply.",
  supportingLine:
    "Interactive learning, curriculum, platforms and AI-powered tools.",
  introVideo: null as Video | null,
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "Academy", href: "/#academy" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

/** Use full addresses: "mailto:name@example.com", "https://..." */
export const contactLinks: {
  label: string;
  text: string;
  href: string | null;
}[] = [
  { label: "Email", text: "", href: null },
  { label: "LinkedIn", text: "", href: null },
  { label: "Book a call", text: "", href: null },
];

export const processSteps = [
  {
    title: "Discover",
    summary: "Find the real performance or learning gap.",
    question: "What do people need to do differently?",
  },
  {
    title: "Define",
    summary: "Turn the gap into clear, observable outcomes.",
    question: "How will we know they can do it?",
  },
  {
    title: "Design",
    summary: "Map the journey, the practice and the feedback.",
    question: "Where will learners decide, try and reflect?",
  },
  {
    title: "Build",
    summary: "Prototype early, test with learners, then refine.",
    question: "Does it work for the people using it?",
  },
  {
    title: "Improve",
    summary: "Measure what transfers and strengthen what doesn’t.",
    question: "What are people applying?",
  },
];

export const academy = {
  name: "The360Degrees Academy",
  role: "Founder and Chief Learning Officer",
  summary: "The academy I founded and lead.",
  url: null as string | null,
  projectSlug: "the360degrees-academy",
};

export const about = {
  statement:
    "Instructional design is the centre of my work. Everything else grows from it.",
  disciplines: [
    {
      title: "Instructional Designer",
      detail: "I shape content into practice, feedback and measurable outcomes.",
    },
    {
      title: "Curriculum Developer",
      detail: "I sequence learning so each step prepares people for the next.",
    },
    {
      title: "Learning Experience Designer",
      detail: "I design how learning looks, feels and responds.",
    },
    {
      title: "AI Learning Innovator",
      detail: "I use AI to build useful tools and web applications for learning.",
    },
  ],
  speaking:
    "I also speak and consult on instructional design, curriculum and AI in learning.",
};
