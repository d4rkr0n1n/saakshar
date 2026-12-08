export const navLinks = [
  { href: "#why", label: "Why it hits" },
  { href: "#pillars", label: "The big four" },
  { href: "#ages", label: "All ages" },
  { href: "#next", label: "Coming soon" },
  { href: "#help", label: "Pull up" },
];

export type PillarIcon = "access" | "quality" | "inclusion" | "lifelong";

export const pillars: { title: string; body: string; icon: PillarIcon }[] = [
  {
    title: "Access",
    body: "A school close by and open to every kid. No fees, uniforms or long walks blocking the way.",
    icon: "access",
  },
  {
    title: "Quality",
    body: "Real teachers, actual books and time to get it. Showing up is step one. Learning is the point.",
    icon: "quality",
  },
  {
    title: "Inclusion",
    body: "Girls, kids with disabilities, first-gen learners and every language. Everyone gets a seat. No gatekeeping.",
    icon: "inclusion",
  },
  {
    title: "Lifelong learning",
    body: "Reading classes for adults, skills for workers and phone basics for elders. Learning doesn’t expire.",
    icon: "lifelong",
  },
];

export const generations = [
  {
    tag: "Kids",
    title: "Main character energy, early",
    body: "Reading, numbers and curiosity in the early years set up everything after. Every kid in class, every day.",
    border: "border-t-saffron",
  },
  {
    tag: "Gen Z and young adults",
    title: "Skills that actually pay off",
    body: "Finishing school, picking your path, learning a trade or getting a degree. A good mentor is a cheat code.",
    border: "border-t-navy",
  },
  {
    tag: "Parents and elders",
    title: "Never too late, fr",
    body: "Reading, money basics and staying safe online. A grandparent who learns to read often becomes a kid’s best teacher.",
    border: "border-t-green",
  },
];

export const upcoming = [
  {
    tag: "Coming soon",
    title: "English Course",
    body: "Level up your English one bite-sized lesson at a time. Speak, write and text in English with confidence, at your own pace.",
  },
  {
    tag: "Coming soon",
    title: "AI Support",
    body: "Stuck on something? Your AI study buddy explains it in a way that actually makes sense. Ask anything, zero judgment.",
  },
];

export const helpWays = [
  { lead: "Give one hour a week", rest: "to help a kid near you with reading or maths. Less than one movie." },
  { lead: "Pass on your old books", rest: "to a school or community library instead of letting them collect dust." },
  { lead: "Teach an elder", rest: "to read a bus board, sign their name or spot a scam message on their phone." },
  { lead: "Be the mentor you needed", rest: "for someone facing exams, college forms or their first job." },
  { lead: "Say something", rest: "when a kid near you isn’t in school, and help their family connect with the local school." },
];

export const pledgeOptions = [
  "Give an hour a week to a young learner",
  "Pass on books to a school or library",
  "Teach an elder a new skill",
  "Mentor someone younger",
  "Speak up for a kid who’s out of school",
];
