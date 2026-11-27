/**
 * Nova Gen site content. Single source of truth for copy, nav, and asset URLs.
 * Browser-safe: no server-only imports, no process.env.
 */

export const LOGO = "/images/novagen-mark.jpeg";
export const HERO_IMAGE = "/images/hero-community.webp";
export const OG_IMAGE = "/images/og-image.jpg";
export const CHALLENGE_ART = "/images/challenge-task-03-04.png";

const GATHERING_01 = "/images/community-gathering-01.jpg";
const GATHERING_02 = "/images/community-gathering-02.jpg";
const GATHERING_03 = "/images/community-gathering-03.jpg";
const EVENT_04 = "/images/community-event-04.jpg";
const EVENT_05 = "/images/community-event-05.jpg";

export const SITE = {
  name: "Nova Gen",
  shortName: "NovaGen",
  tagline: "The Next Generation Starts Here.",
  claim: "A youth-led tech community for learning, building, and growing together across Africa.",
  description:
    "Nova Gen is an African tech community where developers, designers, analysts, founders, and creators connect, collaborate, and build real projects together.",
  tallyUrl: "https://tally.so/r/xVJBLr",
  xUrl: "https://x.com/NovaGenHQ",
  xHandle: "@NovaGenHQ",
  whatsapp: "@NovaGen Whatsapp Community",
  email: "novagen.hub@outlook.com",
  websiteUrl: "https://novagenhq.vercel.app",
  year: 2026,
} as const;

export const NAV = [
  { label: "About", to: "/about" },
  { label: "Community", to: "/community" },
  { label: "Bi-Weekly Challenge", to: "/initiatives/bi-weekly-challenge" },
  { label: "Events", to: "/events" },
  { label: "Partnerships", to: "/partnerships" },
] as const;

export const DISCIPLINES = [
  "Developers",
  "UI/UX Designers",
  "Product Thinkers",
  "Data Analysts",
  "AI/ML Builders",
  "No-Code Creators",
  "Founders",
  "Students",
  "Creatives",
] as const;

export const METRICS = [
  {
    value: "All Stages",
    label: "Builders & Learners",
    detail: "Emerging talent and seasoned builders grow side by side.",
  },
  {
    value: "Peer Reviews",
    label: "Honest Feedback",
    detail: "Share work in progress and get constructive pointers.",
  },
  {
    value: "Every 2 Weeks",
    label: "Build Challenges",
    detail: "Practical briefs from Monday to Saturday.",
  },
  {
    value: "Online & Local",
    label: "Meetups & Sessions",
    detail: "Campus hangouts, workshops, and X Spaces.",
  },
] as const;

export const PILLARS = [
  {
    title: "Mentorship & Guidance",
    body: "Ask open questions and trade insights with peers, moderators, and community leads.",
  },
  {
    title: "Bi-Weekly Build Sprints",
    body: "A focused brief every two weeks keeps members shipping and sharpening their craft.",
  },
  {
    title: "Project Reviews",
    body: "Share progress at any stage and get thoughtful feedback before you launch.",
  },
  {
    title: "Meetups & Campus Days",
    body: "Connect beyond screens through local hangouts, X Spaces, and workshops.",
  },
] as const;

export const PHILOSOPHY = {
  quote: "We provide the structure. The members create the activity.",
  note: "Nova Gen connects learners, builders, and experienced talent across Africa. Everyone has something to offer, and everyone has something to learn.",
} as const;

export const HOW_IT_WORKS = [
  {
    index: "01",
    title: "Connect",
    body: "Meet peers across Africa.",
  },
  {
    index: "02",
    title: "Build",
    body: "Practice with small projects.",
  },
  {
    index: "03",
    title: "Ask & Learn",
    body: "Get unstuck with peer support.",
  },
  {
    index: "04",
    title: "Discover",
    body: "Find gigs, roles, and events.",
  },
  {
    index: "05",
    title: "Get Reviews",
    body: "Improve with peer feedback.",
  },
] as const;

export const PRINCIPLES = [
  {
    index: "01",
    title: "Growth Together",
    body: "Skills develop faster when emerging and experienced builders learn in the open.",
  },
  {
    index: "02",
    title: "Honest Feedback",
    body: "Share works in progress early so a second pair of eyes can help you improve.",
  },
  {
    index: "03",
    title: "Shared Opportunities",
    body: "Internships, roles, contracts, events, and collaborations circulate openly.",
  },
] as const;

export const ECOSYSTEM = [
  {
    title: "General Chat",
    body: "Introductions, open questions, and daily tech conversations.",
  },
  {
    title: "Jobs & Leads",
    body: "Internships, roles, freelance gigs, and grants shared by members.",
  },
  {
    title: "Events & Resources",
    body: "Guides, workshops, talks, and community events.",
  },
  {
    title: "Project Reviews",
    body: "Post work in progress for constructive peer feedback before launching.",
  },
  {
    title: "Community Support",
    body: "Ask questions at any stage, share wins, and find collaborators.",
  },
] as const;

export const CHANNELS = [
  {
    name: "General Chat",
    body: "Introductions, open questions, and everyday tech conversations.",
  },
  {
    name: "Jobs & Leads",
    body: "Internships, bounties, freelance gigs, grants, and referrals.",
  },
  {
    name: "Events & Resources",
    body: "Starter guides, workshops, talks, and upcoming meetups.",
  },
  {
    name: "Announcements",
    body: "Challenge briefs, deadlines, and community notices.",
  },
  {
    name: "Content Creators",
    body: "Member stories, write-ups, design breakdowns, and videos.",
  },
  {
    name: "Project Reviews",
    body: "Friendly peer feedback on projects in progress at any stage.",
  },
] as const;

export const VALUES = [
  {
    title: "Intentionality",
    body: "Pick what you want to learn or build and show up consistently.",
  },
  {
    title: "Access",
    body: "Opportunity should be shared openly, not kept behind closed doors.",
  },
  {
    title: "Excellence",
    body: "Thoughtful feedback helps you improve from wherever you start.",
  },
  {
    title: "Community",
    body: "The group grows stronger when members help each other move forward.",
  },
  {
    title: "Curiosity",
    body: "Questions are welcome at every level, especially when starting out.",
  },
  {
    title: "Authenticity",
    body: "Share real work, honest questions, and steady progress.",
  },
  {
    title: "Global Mindset",
    body: "African by origin, learning and building for a global stage.",
  },
  {
    title: "Reciprocity",
    body: "Pass on what you learn to the next person joining.",
  },
] as const;

export const MOMENTS = [
  {
    src: EVENT_04,
    alt: "Nova Gen members with lanyards and community totes at an expo booth.",
    wide: true,
  },
  {
    src: EVENT_05,
    alt: "Nova Gen members at the AWS Student Builder Group backdrop at Lagos State University.",
    wide: true,
  },
  {
    src: GATHERING_01,
    alt: "Members at the 20 Years of Bringing Africa On-Chain session.",
    wide: false,
  },
  {
    src: GATHERING_02,
    alt: "Nova Gen members sharing community flyers between sessions.",
    wide: false,
  },
  {
    src: GATHERING_03,
    alt: "Nova Gen members in front of an adoption timeline banner.",
    wide: false,
  },
] as const;

export const TEAM = [
  {
    name: "Tomiwa Sanni",
    role: "Founder & Community Lead",
    badge: "Founder / Lead",
    initials: "TS",
    image: "/images/team/tomiwa.webp",
    body: "Founded Nova Gen and guides community direction and culture.",
  },
  {
    name: "Angel Batubo",
    role: "Second Community Lead",
    badge: "Co-Founder",
    initials: "AB",
    image: "/images/team/angel.webp",
    body: "Co-leads community programs, initiatives, and member growth.",
  },
  {
    name: "Awoyale Olamilekan (Laycon)",
    role: "Community Manager",
    badge: "Community Manager",
    initials: "AO",
    image: "/images/team/laycon.webp",
    body: "Runs day-to-day operations, member onboarding, and engagement.",
  },
  {
    name: "Valian Sajoh",
    role: "Community Moderator",
    badge: "Moderator",
    initials: "VS",
    image: "/images/team/valian.webp",
    body: "Supports peer reviews and helps new members settle in.",
  },
  {
    name: "Sunday Esther (Essy)",
    role: "Community Moderator",
    badge: "Moderator",
    initials: "SE",
    image: "/images/team/esther.webp",
    body: "Guides group conversations, project feedback, and event planning.",
  },
] as const;

export type ChallengeStatus = "Open" | "Completed";

export interface ChallengeEntry {
  code: string;
  status: ChallengeStatus;
  title: string;
  deadline: string;
  brief: string;
  task: string;
  deliverables: readonly string[];
  image: string;
  resultsUrl?: string;
  resultsLabel?: string;
}

export const CHALLENGE = {
  code: "Task 03-04",
  title: "Farm to Future: The Scenario",
  deadline: "Saturday 14th Nov 2026",
  cadence: "Every two weeks",
  heroTitle: "Learn. Build. Share. Repeat.",
  heroBody:
    "A bi-weekly challenge that helps builders and creators practice consistently, trade peer feedback, and ship real work.",
  steps: [
    {
      day: "Monday",
      title: "Brief drops",
      body: "A scoped challenge brief is shared. Pick your angle and declare what you want to try.",
    },
    {
      day: "Mid-Week",
      title: "Peer feedback",
      body: "Share rough drafts, sketches, or code in progress and get constructive tips.",
    },
    {
      day: "Iterate",
      title: "Refine the work",
      body: "Apply review suggestions and wrap up a clear demo or write-up.",
    },
    {
      day: "Saturday",
      title: "Final submission",
      body: "Submit your project, design, write-up, or prototype before the deadline.",
    },
    {
      day: "Spotlight",
      title: "Shared on @NovaGenHQ",
      body: "Standout submissions and member efforts are featured on X.",
    },
  ],
  entries: [
    {
      code: "Task 03-04",
      status: "Completed",
      title: "Farm to Future: The Scenario",
      deadline: "Saturday 14th Nov 2026",
      brief:
        "Farmers spend months cultivating crops, yet poor storage, transport gaps, and limited market access cause major losses while buyers struggle for fair prices.",
      task: "Explore any part of the agricultural value chain and propose a practical solution using your skill: design, code, AI, storytelling, research, or strategy.",
      deliverables: [
        "A clear problem or opportunity you identified",
        "Your proposed solution across the agricultural value chain",
        "How it works and who benefits from it",
      ],
      image: CHALLENGE_ART,
      resultsUrl: SITE.xUrl,
      resultsLabel: "View Results on X",
    },
  ] satisfies readonly ChallengeEntry[],
  archiveTitle: "Challenge archive",
  archiveIntro:
    "Review active and completed challenge briefs, deliverables, and X spotlight results.",
  emptyTitle: "No challenges listed yet",
  emptyBody:
    "When a challenge is ready, it will be added here. The challenge runs every two weeks.",
  detailLabels: {
    brief: "Scenario breakdown",
    task: "Your task",
    deliverables: "What to show",
    submission: "Open membership form",
    results: "View Results on X",
    completedNote: "Challenge completed. Check the results and member spotlight on X.",
    close: "Close brief",
  },
} as const;

export const EVENTS = {
  categories: [
    {
      index: "01",
      title: "In-Person Meetups & Hangouts",
      body: "Campus days, tech expos, and local hangouts where members connect in person.",
    },
    {
      index: "02",
      title: "Virtual Workshops & X Spaces",
      body: "Online sessions, practical clinics, and career talks accessible from anywhere.",
    },
  ],
} as const;

export const PARTNERSHIPS = {
  areas: [
    {
      title: "Campus Ambassador Programs",
      body: "Build campus tech presence, student clubs, and activations across African universities.",
    },
    {
      title: "Creator Campaigns & Marketing",
      body: "Work with Nova Gen writers, designers, and video creators on product storytelling.",
    },
    {
      title: "Hackathons & Build Sprints",
      body: "Sponsor a bi-weekly challenge brief or co-host a focused build sprint.",
    },
    {
      title: "Practical Workshops",
      body: "Host hands-on clinics, design critiques, and career sessions for learners and builders.",
    },
    {
      title: "Talent & Opportunity Pipelines",
      body: "Share internships, entry-level roles, bounties, and contract openings with members.",
    },
    {
      title: "Events & Activations",
      body: "Co-create meetups, conferences, and ecosystem gatherings alongside Nova Gen.",
    },
  ],
  note: "These are open partnership areas Nova Gen is ready to explore with aligned teams, not pre-packaged programmes already running.",
  lead: {
    title: "ARISE: Awakening the Giant Within You",
    body: "Nova Gen collaborated with Harness and Honest on ARISE, an online conference equipping members with practical insights and connections.",
    format: "Online conference",
    collaborator: "Harness / Honest (ARISE)",
    host: "Nonye Victory",
  },
} as const;

export const HOME_FAQS = [
  {
    q: "Can beginners or people with no prior experience join?",
    a: "Yes. Beginners and people starting out in tech are welcome alongside experienced builders. You do not need finished projects or expert skills to join, ask questions, and contribute.",
  },
  {
    q: "Who else is inside Nova Gen?",
    a: "Developers, UI/UX designers, product thinkers, data analysts, AI/ML builders, no-code creators, founders, students, and creatives at every stage.",
  },
  {
    q: "How does the Bi-Weekly Challenge work?",
    a: "A brief drops on Monday. Members share rough drafts mid-week for feedback, refine their work, submit on Saturday, and standout projects are shared on @NovaGenHQ.",
  },
  {
    q: "Is there a fee to join?",
    a: "No. Joining through the community membership form and taking part in challenges and discussions is free.",
  },
  {
    q: "What happens after I submit the membership form?",
    a: "The community team reads every submission and follows up directly with onboarding details.",
  },
  {
    q: "How can organisations partner with Nova Gen?",
    a: "Teams can collaborate on campus programs, creator campaigns, build sprints, or workshops by reaching out to @NovaGenHQ on X.",
  },
] as const;

export const JOIN = {
  headline: "Start Learning and Building With Peers.",
  body: "Whether you are just starting out or already shipping projects, fill out the community membership form and tell us what you are building next.",
  formUrl: SITE.tallyUrl,
  steps: [
    {
      title: "Fill the Membership Form",
      body: "Tell us your interests, what you want to learn, and where you are starting from.",
    },
    {
      title: "Team Review",
      body: "Our leads and community managers read every submission and reply directly.",
    },
    {
      title: "Join the Community",
      body: "Get invited into our community groups to introduce yourself, ask questions, and take part.",
    },
  ],
} as const;
