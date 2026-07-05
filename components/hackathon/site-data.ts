import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Compass,
  Cpu,
  Leaf,
  Palette,
  Shield,
  Ship,
  Users,
} from "lucide-react";

/** Late August 2026 — placeholder countdown target */
export const EVENT_DATE = new Date("2026-08-28T09:00:00-04:00");

export const APPLICATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSefAyWm4AX22NGgAfJ-gBXIO58SpU-GVtx67RE-6cgmW6rbHg/viewform?usp=publish-editor";

export const INSTAGRAM_URL = "https://www.instagram.com/dreamhacks_/";

export const LINKEDIN_URL =
  "https://www.linkedin.com/company/dreamhacks-gt/about/?viewAsMember=true";

/** The one approved site image — do not use other photos */
export const SITE_IMAGE = "/hero.png";
export const HERO_IMAGE = SITE_IMAGE;

/** Sustainability brand / mascot moment + Castaway Cove track art */
export const BRAND_SUSTAINABILITY_IMAGE = "/brand-sustainability.png";

export const NAV_LINKS = [
  { label: "Map", href: "#map" },
  { label: "Crew", href: "#crew" },
  { label: "Tracks", href: "#tracks" },
  { label: "Schedule", href: "#schedule" },
  { label: "FAQ", href: "#faq" },
] as const;

import type { ZoneIconKey } from "./icons/IslandIcons";

export interface MapZone {
  id: string;
  label: string;
  iconKey: ZoneIconKey;
  href: string;
  description: string;
  x: string;
  y: string;
}

export const ISLAND_ZONES: MapZone[] = [
  { id: "harbor", label: "Harbor", iconKey: "harbor", href: "#register", description: "Register", x: "12%", y: "72%" },
  { id: "beach", label: "Beach Camp", iconKey: "beach", href: "#first-voyage", description: "First-timers", x: "28%", y: "58%" },
  { id: "jungle", label: "Jungle Lab", iconKey: "jungle", href: "#tracks", description: "Tracks", x: "48%", y: "42%" },
  { id: "lighthouse", label: "Lighthouse", iconKey: "lighthouse", href: "#schedule", description: "Schedule", x: "68%", y: "35%" },
  { id: "dock", label: "Crew Dock", iconKey: "dock", href: "#crew", description: "Meet us", x: "82%", y: "55%" },
  { id: "pier", label: "Mentor Pier", iconKey: "pier", href: "#mentors", description: "Mentors", x: "58%", y: "68%" },
];

export interface VoyageStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const FIRST_VOYAGE_STEPS: VoyageStep[] = [
  {
    step: 1,
    title: "Apply to Join the Crew",
    description: "Sign up when registration opens. No experience needed — just curiosity and a laptop.",
    icon: Ship,
  },
  {
    step: 2,
    title: "Form Your Raft",
    description: "Come solo or bring friends (teams up to 4). We'll help you find teammates at the beach camp.",
    icon: Users,
  },
  {
    step: 3,
    title: "Build & Demo",
    description: "48 hours of hacking, workshops, and fun. Ship something cool and present to judges.",
    icon: Compass,
  },
];

export interface CrewMember {
  name: string;
  role: string;
  school: string;
  initials: string;
  color: string;
}

export const CREW_MEMBERS: CrewMember[] = [
  { name: "Alex Chen", role: "Co-Captain", school: "Northview HS", initials: "AC", color: "#00B4D8" },
  { name: "Maya Patel", role: "Co-Captain", school: "Lambert HS", initials: "MP", color: "#FFB703" },
  { name: "Jordan Kim", role: "Outreach Lead", school: "Wheeler HS", initials: "JK", color: "#2D6A4F" },
  { name: "Sam Rivera", role: "Design Lead", school: "Duluth HS", initials: "SR", color: "#FF6B6B" },
  { name: "Taylor Brooks", role: "GT Mentor", school: "Georgia Tech", initials: "TB", color: "#0077B6" },
  { name: "Riley Nguyen", role: "Logistics", school: "Chamblee HS", initials: "RN", color: "#9B5DE5" },
];

export interface Mentor {
  name: string;
  expertise: string;
  initials: string;
}

export const MENTORS: Mentor[] = [
  { name: "Dr. Kim", expertise: "AI & Machine Learning", initials: "DK" },
  { name: "Chris M.", expertise: "Web Development", initials: "CM" },
  { name: "Priya S.", expertise: "Mobile Apps", initials: "PS" },
  { name: "Marcus T.", expertise: "Hardware & IoT", initials: "MT" },
  { name: "Elena R.", expertise: "UI/UX Design", initials: "ER" },
  { name: "James L.", expertise: "Cybersecurity", initials: "JL" },
];

export interface TrackZone {
  title: string;
  zone: string;
  level: string;
  description: string;
  icon: LucideIcon;
  color: string;
  /** Optional — drop icon at public/tracks/[slug].png when ready */
  iconSrc?: string;
}

export const TRACK_ZONES: TrackZone[] = [
  {
    title: "Castaway Cove",
    zone: "Sustainability & Impact",
    level: "Beginner friendly",
    description: "Build green tech and projects that help the planet.",
    icon: Leaf,
    color: "#2D6A4F",
    iconSrc: BRAND_SUSTAINABILITY_IMAGE,
  },
  {
    title: "Oracle Lagoon",
    zone: "AI & Data Science",
    level: "All levels",
    description: "Dive into ML, chatbots, and data visualization.",
    icon: Brain,
    color: "#0077B6",
  },
  {
    title: "Reef Network",
    zone: "Web & Security",
    level: "Intermediate",
    description: "Websites, apps, and keeping them safe.",
    icon: Shield,
    color: "#6A1B9A",
  },
  {
    title: "Lighthouse Studio",
    zone: "Creative Tech",
    level: "Beginner friendly",
    description: "Games, art, AR/VR, and wild interactive ideas.",
    icon: Palette,
    color: "#E65100",
  },
  {
    title: "Shipyard Bay",
    zone: "Hardware & IoT",
    level: "All levels",
    description: "Robots, sensors, and things that blink and move.",
    icon: Cpu,
    color: "#00838F",
  },
];

export interface ScheduleStop {
  time: string;
  title: string;
  icon: string;
}

export const EXPEDITION_SCHEDULE: ScheduleStop[] = [
  { time: "Sat 9 AM", title: "Check-In & Beach Camp", icon: "camp" },
  { time: "Sat 11 AM", title: "Opening Ceremony", icon: "party" },
  { time: "Sat 12 PM", title: "Hacking Begins!", icon: "code" },
  { time: "Sat 2 PM", title: "Workshop Wave 1", icon: "book" },
  { time: "Sat 7 PM", title: "Dinner & Games", icon: "food" },
  { time: "Sun 12 PM", title: "Mentor Harbor Hours", icon: "mentor" },
  { time: "Sun 4 PM", title: "Submissions Close", icon: "clock" },
  { time: "Sun 6 PM", title: "Demos & Prizes", icon: "prize" },
];

export interface ParentFAQ {
  question: string;
  answer: string;
}

export const PARENT_FAQ: ParentFAQ[] = [
  {
    question: "Is this event supervised?",
    answer:
      "Yes. DreamHacks is organized by high school students with Georgia Tech mentor oversight. Adult volunteers and GT staff are on-site throughout the event.",
  },
  {
    question: "What ages can attend?",
    answer:
      "DreamHacks is designed for high school students. Participants typically range from ages 14–18.",
  },
  {
    question: "Is overnight stay required?",
    answer:
      "Overnight hacking is optional but encouraged for the full experience. Rest areas are available on campus. Students may leave with parent permission.",
  },
  {
    question: "How do I contact organizers?",
    answer:
      "Email help.dreamhacks@gmail.com or call (762) 499-0497. We're happy to answer any parent questions.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "I thought hackathons were only for genius coders. DreamHacks proved me wrong — I built my first app and made friends from three different schools!",
    author: "Jamie L.",
    role: "Sophomore · Alpharetta HS",
  },
  {
    quote: "Leading this island crew taught me more than any class. We're high schoolers running a real event at Georgia Tech.",
    author: "Maya P.",
    role: "Organizer · Lambert HS",
  },
  {
    quote: "The mentors actually explained things without making me feel dumb. Best weekend of my junior year.",
    author: "Dev R.",
    role: "Junior · Wheeler HS",
  },
];

export const SPONSORS = [
  { name: "Georgia Tech", abbr: "GT" },
  { name: "MLH", abbr: "MLH" },
  { name: "GitHub", abbr: "GH" },
  { name: "Figma", abbr: "Fg" },
  { name: "AWS", abbr: "AWS" },
  { name: "Discord", abbr: "Dc" },
] as const;

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is DreamHacks?",
    answer:
      "DreamHacks (GT Oasis) is a high school hackathon at Georgia Tech, organized by high school students for high school students. Build projects, learn new skills, and compete for prizes — no experience required.",
  },
  {
    question: "Who can apply?",
    answer: "Current high school students from any school. Whether you're a beginner or already code for fun, you belong here.",
  },
  {
    question: "How much does it cost?",
    answer: "Completely free — meals, swag, workshops, Wi-Fi, and mentorship included.",
  },
  {
    question: "Do I need a team?",
    answer: "Nope! Come solo and we'll help you find a crew at team formation. Teams of up to 4 work great too.",
  },
  {
    question: "What should I bring?",
    answer: "Laptop, charger, and enthusiasm. Optional: sleeping bag if staying overnight, toiletries, and any hardware you want to hack with.",
  },
  {
    question: "What can I win?",
    answer: "MacBook Neos for grand prize winners, plus track prizes, sponsor challenges, and tons of swag.",
  },
];
