export const navLinks = [
  { href: "#why", label: "Why it matters" },
  { href: "#pillars", label: "Pillars" },
  { href: "#ages", label: "Every age" },
  { href: "#help", label: "Help" },
];

export type PillarIcon = "access" | "quality" | "inclusion" | "lifelong";

export const pillars: { title: string; body: string; icon: PillarIcon }[] = [
  {
    title: "Access",
    body: "A school within reach, open to every child, with no fee, uniform or distance keeping them out.",
    icon: "access",
  },
  {
    title: "Quality",
    body: "Trained teachers, books in hand and time to understand, so children learn and don’t just attend.",
    icon: "quality",
  },
  {
    title: "Inclusion",
    body: "Girls, children with disabilities, first-generation learners and every language community, side by side.",
    icon: "inclusion",
  },
  {
    title: "Lifelong learning",
    body: "Literacy classes for adults, skills for workers and digital basics for elders. Learning has no age limit.",
    icon: "lifelong",
  },
];

export const generations = [
  {
    tag: "Children",
    title: "A strong start",
    body: "Reading, numbers and curiosity in the early years shape everything after. Every child in a classroom, every day.",
    border: "border-saffron",
  },
  {
    tag: "Young people",
    title: "Skills for life and work",
    body: "Finishing school, choosing a path and learning a trade or a degree. Mentors and role models make the difference.",
    border: "border-navy",
  },
  {
    tag: "Parents and elders",
    title: "Never too late",
    body: "Adult literacy, money basics and staying safe online. A grandparent who learns to read often becomes a child’s best teacher.",
    border: "border-green",
  },
];

export const helpWays = [
  { lead: "Give an hour a week", rest: "to help a child in your area with reading or sums." },
  { lead: "Pass on books", rest: "your family has outgrown to a school or community library." },
  { lead: "Teach an elder", rest: "to read a bus board, sign their name or use a phone safely." },
  { lead: "Mentor a young person", rest: "through exams, college forms or a first job." },
  { lead: "Speak up", rest: "when a child near you is out of school, and connect the family with the local school." },
];

export const pledgeOptions = [
  "Give an hour a week to a young learner",
  "Pass on books to a school or library",
  "Teach an elder a new skill",
  "Mentor a young person",
  "Speak up for a child out of school",
];
