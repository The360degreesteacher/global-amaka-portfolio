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
  fullName: "Chiamaka Mbaegbu",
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

/** An enquiry page, not a calendar or booking system. */
const enquiryUrl = "https://the360degreesacademy.com.ng/enquire/";

export const speaking = {
  title: "Speaking and Consulting",
  description:
    "I speak, facilitate and consult on instructional design, curriculum, interactive learning and AI in education.",
  buttonLabel: "Speaking & Consulting Enquiries",
  linkText: "Make an enquiry",
  url: enquiryUrl,
};

/**
 * Use full addresses: "mailto:name@example.com", "https://..."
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
  { label: speaking.title, text: speaking.linkText, href: speaking.url },
];

export const processSteps: {
  title: string;
  summary: string;
  question: string;
  link?: { label: string; href: string };
}[] = [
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
    summary:
      "Map the learning journey, practice, feedback and key scenes before development begins.",
    question: "What will learners see, hear, decide and do?",
    link: { label: "View Storyboard Sample", href: "/storyboard" },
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

export type Course = {
  title: string;
  description: string;
  /** Shown whole, never cropped. Until one is supplied, a drawing stands in. */
  image: { src: string; alt: string } | null;
};

export const academy = {
  name: "The360Degrees Academy",
  role: "Founder and Chief Learning Officer",
  heading: "Learning designed for real progress.",
  description:
    "I founded The360Degrees Academy to create practical, interactive learning experiences that help educators and professionals build skills they can use.",
  /** Both course cards and the main button lead here. */
  coursesUrl: "https://the360degreesacademy.com.ng/courses/",
  buttonLabel: "Explore Academy Courses",
  newTabLabel: "Academy course catalogue, opens in a new tab",
  founderLinkLabel: "See My Role as Founder",
  projectSlug: "the360degrees-academy",
  courses: [
    {
      title: "LinkedIn Makeover Lab",
      description:
        "Build a profile that communicates your value, strengthens your professional presence and opens doors.",
      // When the image is in public/images, use:
      // { src: "/images/linkedin-makeover-lab.webp", alt: "LinkedIn Makeover Lab course inside The360Degrees Academy" }
      image: null,
    },
    {
      title: "The Vision Board Studio",
      description:
        "Turn your vision into clear goals, an actionable plan and consistent progress.",
      image: {
        src: "/images/vision-board-studio.webp",
        alt: "The Vision Board Studio course from The360Degrees Academy",
      },
    },
  ] as Course[],
};

export const about = {
  title: "About Chiamaka Mbaegbu",
  identity: "Known professionally as Global Amaka",
  statement:
    "I design for what people need to do—not just what they need to know.",
  introduction: [
    "I’m Chiamaka Mbaegbu, known professionally as Global Amaka—an instructional designer and curriculum developer with 15 years in education and three years designing digital learning experiences.",
    "My classroom experience taught me how people learn. My instructional-design practice taught me how to turn that understanding into curricula, simulations, courses and learning platforms that support real performance.",
  ],
  experience: [
    { years: 15, field: "in education" },
    { years: 3, field: "in instructional design" },
  ],
  philosophy: {
    highlight: "I don’t begin with a course. I begin with the problem.",
    support:
      "Not every performance challenge requires training. I first identify the real gap, the people affected and what needs to change. When learning is the right solution, I design experiences that help people practise, make decisions, receive feedback, create and solve problems.",
  },
  principles: [
    {
      title: "Diagnose before designing",
      detail:
        "I identify whether the challenge is truly a learning problem before recommending a solution.",
    },
    {
      title: "Design for action",
      detail:
        "I create opportunities to practise, make decisions, receive feedback and apply learning.",
    },
    {
      title: "Build the right solution",
      detail:
        "The answer may be a curriculum, simulation, course, learning platform or performance-support tool.",
    },
  ],
  closing:
    "That philosophy guides everything I build—from K–12 curriculum experiences to workplace simulations, academies and AI-powered learning tools.",
};
