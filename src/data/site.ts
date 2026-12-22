/**
 * Site-wide details. Anything set to `null` is hidden from visitors.
 */

export type IntroVideo = {
  /** The part of the YouTube address after youtu.be/ */
  youtubeId: string;
  /** Read aloud by screen readers. */
  title: string;
  /** A 16:9 still in /public, shown before the video plays. */
  poster: string | null;
};

export type Video =
  /** A file in /public, e.g. "/video/intro.mp4". Captions are a .vtt file. */
  | { kind: "file"; src: string; captions?: string; poster?: string }
  /** An embed address, e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID" */
  | { kind: "embed"; src: string }
  /** A page that hosts the video. Shown as a button. */
  | { kind: "link"; src: string };

export const site = {
  name: "Global Amaka",
  role: "Instructional Designer",
  headline: "I design learning people can experience, practise and apply.",
  supportingLine:
    "Interactive learning, curriculum, platforms and AI-powered tools.",
  introVideo: {
    youtubeId: "jdLrC2lbkRw",
    title: "Meet Global Amaka",
    poster: "/images/intro-video-jdLrC2lbkRw.jpg",
  } as IntroVideo | null,
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "Academy", href: "/#academy" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Use full addresses: "mailto:name@example.com", "https://..."
 * To add a booking link, copy an entry and label it "Book a call".
 */
export const contactLinks: {
  label: string;
  text: string;
  href: string;
}[] = [
  {
    label: "Email",
    text: "Send an email",
    href: "mailto:mbaegbuchiamaka006@gmail.com",
  },
  {
    label: "LinkedIn",
    text: "View my profile",
    href: "https://www.linkedin.com/in/chiamaka-mbaegbu-080370126",
  },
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
  summary: "A home for practical courses and professional growth.",
  url: "https://www.the360degreesacademy.com.ng" as string | null,
  projectSlug: "the360degrees-academy",
};

export const about = {
  statement:
    "15 years of teaching taught me to ask one question first: what should someone be able to do after this?",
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
