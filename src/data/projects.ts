import type { Video } from "./site";

/**
 * HOW TO EDIT A PROJECT
 * 1. Find it in `projects` below, or copy one and give it a new `slug`.
 * 2. Replace `null` or an empty list `[]` with real information.
 *    Anything left empty is hidden from visitors.
 * 3. Put images in /public/images and refer to them as "/images/name.jpg".
 * 4. Set `status` to "published" when the case study is ready.
 *    Drafts do not appear anywhere on the site.
 */

export type PathwaySlug =
  | "organizations"
  | "k12-schools"
  | "curriculum-design"
  | "learning-platforms";

export type ProjectGroup = "Interactive Science" | "Interactive Mathematics";

export type Pathway = {
  slug: PathwaySlug;
  title: string;
  line: string;
  detail: string;
  includes: string[];
  /** Optional subsections. Projects join one through their `group`. */
  groups?: ProjectGroup[];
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
  group?: ProjectGroup;
  /** Drafts are left out of the site completely. */
  status: "draft" | "published";
  /** Show on the homepage. */
  selected: boolean;
  summary: string;
  projectType: string | null;
  organization: string | null;
  challenge: string | null;
  audience: string | null;
  role: string | null;
  designDecisions: { decision: string; reason: string }[];
  process: { stage: string; detail: string }[];
  solution: string | null;
  /** What learners do, in order. Revealed on click. */
  learnersDo: string[];
  tools: string[];
  liveUrl: string | null;
  /** Button text for the live link. */
  liveLabel: string;
  /** Read to screen readers after the button text. */
  liveNewTabLabel?: string;
  video: Video | null;
  /** The first image is also the cover. */
  images: ProjectImage[];
  /** Disclaimers, such as "fictional company". */
  note: string | null;
};

export const pathways: Pathway[] = [
  {
    slug: "organizations",
    title: "Organizations",
    line: "I design learning experiences that solve workplace and business problems.",
    detail: "People practise real decisions before the stakes are real.",
    includes: ["Corporate learning", "Workplace simulations"],
  },
  {
    slug: "k12-schools",
    title: "K–12 Schools",
    line: "I turn curriculum into interactive experiences learners can explore, practise and understand.",
    detail: "Pupils explore, respond and create, not just read and recall.",
    includes: ["Interactive lessons", "Curriculum experiences"],
    groups: ["Interactive Science", "Interactive Mathematics"],
  },
  {
    slug: "curriculum-design",
    title: "Curriculum Design",
    line: "I design purposeful curricula that connect outcomes, content, practice and assessment.",
    detail: "Outcomes, activities and assessment point the same way.",
    includes: ["Curriculum design", "Course design", "Storyboarding"],
  },
  {
    slug: "learning-platforms",
    title: "Learning Platforms",
    line: "I build digital learning platforms that bring courses, tools and learner journeys together.",
    detail: "The platform supports the learning, never the reverse.",
    includes: ["Learning platforms", "AI-assisted web applications"],
  },
];

/** Every field a new project starts with. */
const empty = {
  projectType: null,
  organization: null,
  challenge: null,
  audience: null,
  role: null,
  designDecisions: [],
  process: [],
  solution: null,
  learnersDo: [],
  tools: [],
  liveUrl: null,
  liveLabel: "Try it yourself",
  video: null,
  images: [],
  note: null,
} satisfies Partial<Project>;

const youtube = (id: string): Video => ({
  kind: "embed",
  src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
});

const allProjects: Project[] = [
  // ---------- Organizations ----------
  {
    ...empty,
    slug: "warehouse-safety",
    title: "Warehouse Safety: The First Shift",
    pathway: "organizations",
    status: "published",
    selected: true,
    summary: "New employees practise spotting hazards before they face them.",
    challenge:
      "Safety stays theoretical when employees only read rules or watch demonstrations.",
    audience: "Newly recruited warehouse employees",
    role: "End-to-end instructional design and development",
    designDecisions: [
      {
        decision: "Set it on a first shift",
        reason:
          "Learners move from orientation to independent safety judgement.",
      },
      {
        decision: "Make the environment inspectable",
        reason:
          "Realistic visuals give learners a low-risk place to inspect, identify and decide.",
      },
    ],
    solution:
      "A scenario-based safety and compliance experience built on inspection, investigation and decisions.",
    learnersDo: [
      "Inspect PPE",
      "Hunt for warehouse hazards",
      "Investigate an incident",
      "Respond to forklift and pedestrian situations",
      "Complete a final safety assessment",
    ],
    tools: [
      "Claude Code",
      "ChatGPT",
      "Google Flow",
      "HeyGen",
      "GitHub",
      "Vercel",
    ],
    liveUrl: "https://xyz-logistics-safety-training.vercel.app/",
    video: youtube("iIk9796NmxY"),
    images: [
      {
        src: "/images/warehouse-safety-first-shift.webp",
        alt: "Warehouse Safety: The First Shift cover, showing a warehouse employee in a hard hat and high-visibility vest",
        width: 1536,
        height: 864,
      },
    ],
    note: "XYZ Logistics is a fictional company. This is an independent design demonstration, not accredited safety training.",
  },
  {
    ...empty,
    slug: "the-difficult-conversation",
    title: "The Difficult Conversation",
    pathway: "organizations",
    status: "published",
    selected: true,
    summary: "New managers practise performance conversations safely.",
    challenge:
      "New managers may know the principles, yet struggle to apply them when a conversation becomes emotional.",
    audience: "Newly promoted managers and team leaders",
    role: "Instructional design and development",
    designDecisions: [
      {
        decision: "Let learners fail safely",
        reason:
          "Unproductive choices have consequences and a structured way to recover.",
      },
      {
        decision: "Assess with real workplace tasks",
        reason:
          "Learners apply judgement in context instead of answering recall-based quizzes.",
      },
      {
        decision: "Offer guided and independent routes",
        reason: "Learners can complete the experience with or without support.",
      },
    ],
    solution:
      "A six-stage leadership simulation with adaptive, video-based conversations and a personalised performance report.",
    learnersDo: [
      "Investigate performance records",
      "Separate facts from assumptions",
      "Navigate emotional responses",
      "Recover from unproductive choices",
      "Create a performance improvement plan",
      "Complete a leadership assessment",
    ],
    tools: ["Claude Code", "Generative AI", "GitHub", "Vercel"],
    video: youtube("_dlLzU52zwI"),
    images: [
      {
        src: "/images/the-difficult-conversation.webp",
        alt: "The Difficult Conversation cover, showing a manager and an employee talking across a desk",
        width: 1672,
        height: 941,
      },
    ],
    note: "Meridian Global Consulting is a fictional company. This is an independent portfolio project.",
  },
  {
    ...empty,
    slug: "room-305",
    title: "Room 305 — Ready for the Next Guest?",
    pathway: "organizations",
    status: "published",
    selected: false,
    summary:
      "I designed an interactive hotel-housekeeping experience where learners inspect, decide and apply professional guest-readiness standards.",
    organization: "Grand Aurelia Hotel",
    challenge:
      "Room-readiness standards can remain procedural when employees only read checklists or watch demonstrations.",
    audience:
      "Hotel housekeeping staff and hospitality employees responsible for preparing guest rooms",
    role: "End-to-end instructional design, scenario design and interactive development",
    solution:
      "A six-stage interactive assignment that places learners inside Room 305 and asks them to inspect, make decisions and prepare the room for its next guest.",
    liveUrl: "https://grand-aurelia-hotel-training.vercel.app/",
    images: [
      {
        src: "/images/grand-aurelia-hotel-room-305.webp",
        alt: "Grand Aurelia Hotel Room 305 guest-service decision simulation",
        width: 1672,
        height: 941,
      },
    ],
    note: "Grand Aurelia Hotel is a fictional company. This is an original professional portfolio demonstration and does not confer an accredited qualification.",
  },
  {
    ...empty,
    slug: "cybersecurity-simulation",
    title: "ADSS Cybersecurity Simulation",
    pathway: "organizations",
    status: "published",
    selected: false,
    summary:
      "Staff practise judgement before a real threat reaches their inbox.",
    audience: "Workplace staff",
    designDecisions: [
      {
        decision: "Consequence, feedback, retry",
        reason: "Learners see where a choice leads, then try again.",
      },
    ],
    solution:
      "A branching course where learners decide how to respond to social-engineering threats.",
    tools: ["Articulate Storyline 360"],
    video: youtube("2w_mzE6zgVU"),
    images: [
      {
        src: "/images/adss-cybersecurity-simulation.webp",
        alt: "Cybersecurity Starts With You cover for the ADSS branching simulation",
        width: 1448,
        height: 1086,
      },
    ],
  },

  // ---------- K–12 Schools ----------
  {
    ...empty,
    slug: "digestive-journey",
    title: "The Digestive Journey",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: true,
    summary: "Learners choose a food and follow it through the body.",
    challenge:
      "Digestion happens inside the body, where learners can’t observe it.",
    audience: "Learners aged 10–14",
    role: "Learning experience design and development",
    designDecisions: [
      {
        decision: "Let the learner pick the food",
        reason: "Parts of the experience adapt to that choice.",
      },
      {
        decision: "Explain every answer",
        reason: "Immediate feedback teaches as learners go.",
      },
    ],
    solution:
      "A guided, responsive simulation that makes each stage of digestion visible and hands-on.",
    learnersDo: [
      "Select a food",
      "Simulate chewing and swallowing",
      "Observe peristalsis",
      "Activate digestive processes",
      "Explore nutrient absorption",
      "Complete interactive assessments",
    ],
    tools: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Animated SVG",
      "Claude Code",
    ],
    liveUrl: "https://digestive-journey.vercel.app/",
    video: youtube("1oLitHu_Kow"),
    images: [
      {
        src: "/images/digestive-journey.webp",
        alt: "The Digestive Journey cover, showing Global Amaka beside an illustrated digestive system",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    ...empty,
    slug: "respiratory-journey",
    title: "The Respiratory Journey",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: false,
    summary: "Learners follow a breath and discover how the lungs work.",
    challenge:
      "Breathing is familiar. The pressure changes and gas exchange behind it are hidden.",
    audience: "Learners aged 10–14",
    role: "Learning experience design and development",
    designDecisions: [
      {
        decision: "One connected process at a time",
        reason: "Learners build the full picture step by step.",
      },
      {
        decision: "Make retrying normal",
        reason: "Challenges give immediate feedback and another attempt.",
      },
    ],
    solution:
      "A guided journey with a breathing model learners can manipulate for themselves.",
    learnersDo: [
      "Explore respiratory anatomy",
      "Follow animated airflow",
      "Manipulate a breathing model",
      "Investigate gas exchange",
      "Compare inhaled and exhaled air",
      "Complete knowledge checks",
    ],
    tools: ["HTML", "CSS", "JavaScript", "SVG animation", "Claude Code"],
    liveUrl: "https://respiratory-journey.vercel.app/",
    video: youtube("DtINBI9utGc"),
    images: [
      {
        src: "/images/respiratory-journey.webp",
        alt: "The Respiratory Journey cover, showing illustrated lungs and airways",
        width: 1536,
        height: 864,
      },
    ],
    note: "Introduced to students in a real classroom. This was an initial demonstration, not a formal evaluation of learning outcomes.",
  },
  {
    ...empty,
    slug: "circulatory-journey",
    title: "The Circulatory Journey",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: false,
    summary: "Learners trace a blood cell, then run a pulse investigation.",
    challenge:
      "Static diagrams struggle to show the heart, vessels and two circulation loops as one moving system.",
    audience: "Learners aged 10–14",
    role: "Learning experience design and development",
    designDecisions: [
      {
        decision: "Structure it as an investigation",
        reason:
          "Learners explore first, then apply what they know through prediction, data and charts.",
      },
    ],
    solution:
      "A guided scientific investigation that connects physical activity with measurable changes in heart rate.",
    learnersDo: [
      "Explore heart anatomy",
      "Follow a blood cell through both loops",
      "Match and compare blood vessels",
      "Use a heart-rate simulation",
      "Run a pulse investigation with charts",
    ],
    tools: ["HTML", "CSS", "JavaScript", "SVG animation", "Claude Code"],
    liveUrl: "https://circulatory-journey.vercel.app/",
    video: youtube("-Izhk_h5Eww"),
    images: [
      {
        src: "/images/circulatory-journey.webp",
        alt: "The Circulatory Journey cover, showing an illustrated heart and blood vessels",
        width: 1536,
        height: 864,
      },
    ],
  },
  {
    ...empty,
    slug: "excretory-journey",
    title: "Excretory Journey",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: false,
    summary: "Young learners explore how the body removes waste.",
    challenge:
      "Waste removal involves several connected processes that young learners can’t see.",
    audience: "Elementary learners",
    role: "Learning experience design and development",
    designDecisions: [
      {
        decision: "Show cause and effect",
        reason:
          "Learners explore what happens and why, without relying on text alone.",
      },
    ],
    solution:
      "A narrated science experience that ends with a personalised Body Scientist Certificate.",
    learnersDo: [
      "Follow kidney filtration",
      "Investigate sweating and temperature",
      "Simulate breathing and gas exchange",
      "Follow solid-waste formation",
      "Complete a handwashing activity",
      "Respond to visual assessments",
    ],
    tools: ["Claude Code", "GitHub", "Vercel"],
    liveUrl: "https://excretory-journey.vercel.app/",
    images: [
      {
        src: "/images/excretory-journey-thumbnail.png",
        alt: "Excretory Journey interactive human waste-removal learning experience",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    ...empty,
    slug: "photosynthesis-journey",
    title: "Photosynthesis Journey",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: false,
    summary: "Learners plant a seed and travel inside the leaf.",
    challenge:
      "Plant growth unfolds through hidden processes across roots, stems and leaves.",
    audience: "Elementary learners",
    role: "Learning experience design and development",
    designDecisions: [
      {
        decision: "Connect every stage in one journey",
        reason:
          "Learners see how water, sunlight and carbon dioxide work together to support growth.",
      },
    ],
    solution:
      "A narrated virtual adventure that ends with a personalised Plant Scientist Certificate.",
    learnersDo: [
      "Plant and water seeds",
      "Observe germination",
      "Follow water through roots and stems",
      "Explore the inside of a leaf",
      "Run plant-growth experiments",
      "Complete interactive assessments",
    ],
    tools: ["Claude Code", "GitHub", "Vercel"],
    liveUrl: "https://photosynthesis-journey.vercel.app/",
    images: [
      {
        src: "/images/photosynthesis-journey-thumbnail.png",
        alt: "Photosynthesis Journey interactive learning experience inside a leaf",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    ...empty,
    slug: "living-plant-lab",
    title: "Living Plant Lab",
    pathway: "k12-schools",
    group: "Interactive Science",
    status: "published",
    selected: false,
    summary: "A virtual lab for testing what drives photosynthesis.",
    challenge:
      "Learners can memorise the ingredients of photosynthesis without understanding what changes its rate.",
    role: "Instructional design and AI-assisted prototyping",
    designDecisions: [
      {
        decision: "Start with a prediction",
        reason: "Learners commit to an idea, then test it.",
      },
      {
        decision: "End with a problem to solve",
        reason:
          "Diagnosing a greenhouse asks learners to use evidence, then explain it in a report.",
      },
    ],
    solution:
      "A five-stage inquiry, from prediction to scientific report, built around a model tomato plant.",
    learnersDo: [
      "Adjust four environmental controls",
      "Compare gas-exchange readings and graphs",
      "Plan a fair test",
      "Rescue a greenhouse using evidence",
      "Write a scientific report",
    ],
    tools: ["AI-assisted web prototyping", "Vercel"],
    liveUrl: "https://living-plant-lab.vercel.app",
    video: youtube("zOJjBTsV8Y8"),
    images: [
      {
        src: "/images/photosynthesis-plant-lab.webp",
        alt: "Photosynthesis Plant Lab cover, showing a plant and the simulation interface",
        width: 1672,
        height: 941,
      },
    ],
    note: "This is an educational prototype. Results come from an illustrative model, not laboratory measurements, and the model has not been independently validated.",
  },
  {
    ...empty,
    slug: "polygon-city",
    title: "Polygon City",
    pathway: "k12-schools",
    group: "Interactive Mathematics",
    status: "published",
    selected: false,
    summary:
      "Learners design and build a virtual city while exploring polygons, geometric properties and mathematical relationships.",
    projectType: "Interactive Mathematics Experience",
    audience: "Grade 4 and elementary mathematics learners",
    role: "End-to-end learning experience design and interactive development",
    liveUrl: "https://polygon-city-osii.vercel.app/",
    images: [
      {
        src: "/images/polygon-city-thumbnail.png",
        alt: "Polygon City interactive geometry and city-building experience",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    ...empty,
    slug: "decimal-supermarket",
    title: "Decimal Supermarket",
    pathway: "k12-schools",
    group: "Interactive Mathematics",
    status: "published",
    selected: false,
    summary:
      "Learners apply decimal concepts through shopping, budgeting, calculating totals and giving change.",
    projectType: "Interactive Mathematics Experience",
    audience: "Grade 4 and elementary mathematics learners",
    role: "End-to-end learning experience design and interactive development",
    liveUrl: "https://decimal-supermarket.vercel.app/",
    images: [
      {
        src: "/images/decimal-supermarket-thumbnail.png",
        alt: "Decimal Supermarket interactive shopping and budgeting simulation",
        width: 1672,
        height: 941,
      },
    ],
  },
  {
    ...empty,
    slug: "multiplication-bakery",
    title: "Multiplication Bakery",
    pathway: "k12-schools",
    group: "Interactive Mathematics",
    status: "published",
    selected: false,
    summary:
      "Learners run a virtual bakery and solve multiplication problems through orders, baking and customer-service challenges.",
    projectType: "Interactive Mathematics Experience",
    audience: "Grade 4 and elementary mathematics learners",
    role: "End-to-end learning experience design and interactive development",
    liveUrl: "https://multiplication-bakery.vercel.app/",
    images: [
      {
        src: "/images/multiplication-bakery-thumbnail.png",
        alt: "Multiplication Bakery interactive multiplication and customer-order simulation",
        width: 1672,
        height: 941,
      },
    ],
  },

  // ---------- Curriculum Design ----------
  {
    ...empty,
    slug: "english-grades-10-12",
    title: "English eLearning, Grades 10–12",
    pathway: "curriculum-design",
    status: "published",
    selected: false,
    summary: "A three-grade English course suite for Stella Pryde Academy.",
    audience: "Learners in Grades 10–12",
    role: "Chief Instructional Designer",
    solution:
      "A coherent programme: I designed the courses, developed the digital materials and managed the Moodle environment.",
    tools: [
      "Moodle",
      "Articulate Storyline 360",
      "Rise 360",
      "Genially",
      "WeAreLearning",
    ],
  },
  {
    ...empty,
    slug: "teach-esl-like-a-pro",
    title: "Teach ESL Like a Pro",
    pathway: "curriculum-design",
    status: "published",
    selected: true,
    summary: "A 29-lecture course for people who want to teach English.",
    audience: "Beginner to intermediate ESL teachers",
    role: "Course creator",
    solution:
      "Classroom experience, turned into practical guidance for planning and delivering ESL lessons.",
    tools: ["Video lessons", "Udemy"],
    liveUrl:
      "https://www.udemy.com/course/teach-esl-like-a-pro-the-complete-beginner-to-intermediate/",
    liveLabel: "View the course",
    images: [
      {
        src: "/images/teach-esl-like-a-pro.webp",
        alt: "Teach ESL Like a Pro course cover, showing Global Amaka beside a lesson on a laptop",
        width: 1448,
        height: 1086,
      },
    ],
  },

  // ---------- Learning Platforms ----------
  {
    ...empty,
    slug: "the360degrees-academy",
    title: "The360Degrees Academy",
    pathway: "learning-platforms",
    status: "published",
    selected: false,
    summary: "The online academy I founded and lead.",
    audience: "Educators and early-career professionals",
    role: "Founder and Chief Learning Officer",
    solution:
      "A home for practical courses and professional growth. I developed the website and integrated its learning management.",
    liveUrl: "https://www.the360degreesacademy.com.ng",
    liveLabel: "Visit the academy",
    images: [
      {
        src: "/images/the360degrees-academy.webp",
        alt: "The360Degrees Academy website shown on a laptop and a phone",
        width: 1536,
        height: 1024,
      },
    ],
  },
  {
    ...empty,
    slug: "teachvanta",
    title: "TeachVanta",
    pathway: "learning-platforms",
    status: "published",
    selected: true,
    summary: "A career-readiness platform for teachers.",
    audience: "Teachers",
    solution:
      "Teachers build a professional profile, document evidence of their skills and prepare for opportunities.",
    liveUrl: "https://teachvanta.vercel.app/",
    liveLabel: "Visit TeachVanta",
    images: [
      {
        src: "/images/teachvanta.webp",
        alt: "TeachVanta cover, showing Global Amaka beside the platform dashboard",
        width: 1448,
        height: 1086,
      },
    ],
  },
  {
    ...empty,
    slug: "teachvanta-career-passport",
    title: "Career Passport Simulation",
    pathway: "learning-platforms",
    status: "published",
    selected: false,
    summary: "Guided software practice for TeachVanta users.",
    challenge:
      "Teachers need to bring credentials, experience and evidence together in one career-ready profile.",
    audience: "Educators",
    role: "Instructional and software simulation design",
    designDecisions: [
      {
        decision: "Show it, then practise it",
        reason: "A narrated tour comes first. Guided tasks follow.",
      },
      {
        decision: "Follow one educator",
        reason:
          "Ada Okafor, a fictional teacher, gives each task a realistic context.",
      },
    ],
    solution:
      "A product simulation with ten guided tasks, each with hints and feedback.",
    learnersDo: [
      "Add professional information",
      "Review qualifications and experience",
      "Add a skill with evidence",
      "Search, save and check teaching roles",
      "Set a career goal",
      "Run a readiness analysis",
    ],
    tools: ["AI-assisted development"],
    liveUrl: "https://claude.ai/artifact/Cjr8QaQ8DVW2Rt3puna39X",
    video: {
      kind: "link",
      src: "https://claude.ai/artifact/Cjr8QaQ8DVW2Rt3puna39X#watch-demo",
    },
    note: "A standalone prototype with fictional data and sample vacancies. It is not connected to the live TeachVanta application.",
  },
  {
    ...empty,
    slug: "mini-amaka",
    title: "Mini Amaka",
    pathway: "learning-platforms",
    status: "published",
    selected: false,
    summary: "An AI teaching assistant for ESL teachers.",
    audience: "ESL teachers",
    role: "Independent creator",
    solution:
      "An AI agent that brings my classroom experience into a tool teachers can use for practical support.",
    tools: ["Botpress"],
    liveUrl:
      "https://cdn.botpress.cloud/webchat/v3.7/shareable.html?configUrl=https://files.bpcontent.cloud/2025/12/07/04/20251207042019-CVCU4I7V.json",
    liveLabel: "Try Mini Amaka",
    liveNewTabLabel: "Mini Amaka chatbot, opens in a new tab",
    images: [
      {
        src: "/images/mini-amaka.webp",
        alt: "Mini Amaka AI teaching assistant for ESL teachers",
        width: 1672,
        height: 941,
      },
    ],
  },
];

export const projects = allProjects.filter(
  ({ status }) => status === "published",
);

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getPathway = (slug: string) =>
  pathways.find((pathway) => pathway.slug === slug);

export const getProjectsByPathway = (slug: PathwaySlug) =>
  projects.filter((project) => project.pathway === slug);
