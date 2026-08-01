import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Compass,
  Leaf,
  Ship,
  ShoppingBag,
  Users,
} from "lucide-react";

/** Sunday, August 30, 2026 — 9:00 AM ET */
export const EVENT_DATE = new Date("2026-08-30T09:00:00-04:00");

export const EVENT_END = "6:00 PM";
export const EVENT_TIME_RANGE = "9:00 AM – 6:00 PM";

export const VENUE_NAME = "Instructional Center";
export const VENUE_ADDRESS = "759 Ferst Drive N.W., Atlanta, GA 30318";
export const VENUE_SHORT = "Instructional Center · Georgia Tech";
export const VENUE_MAPS_URL =
  "https://maps.google.com/?q=759+Ferst+Drive+N.W.,+Atlanta,+GA+30318";

export const APPLICATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSefAyWm4AX22NGgAfJ-gBXIO58SpU-GVtx67RE-6cgmW6rbHg/viewform?usp=dialog";

/** Interest form for joining the DreamHacks organizing crew */
export const CREW_INTEREST_FORM_URL = "https://forms.gle/FGdig1xyWZ88EZin8";

/** DreamHacks × ByteFight pre-hackathon online coding competition */
export const BYTEFIGHT_REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf_F-zZyL09Ze6JdFujOmhy5wGlyLgZ6YQjOQW7IcN-Two7qw/viewform?usp=dialog";

export const DISCORD_URL = "https://discord.gg/YBu4gmSV2";

export const INSTAGRAM_URL = "https://www.instagram.com/dreamhacks_/";

export const LINKEDIN_URL =
  "https://www.linkedin.com/company/dreamhacks-gt/about/?viewAsMember=true";

export const CONTACT_FOUNDERS = [
  {
    name: "Sudhith Mannuru",
    email: "Sudhithmannuru@gmail.com",
    phone: "470-446-9675",
    phoneHref: "tel:+14704469675",
    emailHref: "mailto:Sudhithmannuru@gmail.com",
  },
  {
    name: "Arshia Bajaj",
    email: "Arshiabajaj2022@gmail.com",
    phone: "(205) 223-8228",
    phoneHref: "tel:+12052238228",
    emailHref: "mailto:Arshiabajaj2022@gmail.com",
  },
] as const;

/** Both founders — used for contact form + sponsor inquiries */
export const CONTACT_MAILTO =
  "mailto:Sudhithmannuru@gmail.com,Arshiabajaj2022@gmail.com";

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
  { label: "Workshops", href: "#workshops" },
  { label: "Judges", href: "#judges" },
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
    title: "Express Interest",
    description: "Fill out the interest form so we can notify you when registration opens. No experience needed.",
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
    description: "A full day of hacking, workshops, and fun — 9 AM to 6 PM. Ship something cool and present to judges.",
    icon: Compass,
  },
];

export interface CrewMember {
  name: string;
  role: string;
  school: string;
  initials: string;
  color: string;
  photoSrc?: string;
}

export const CREW_MEMBERS: CrewMember[] = [
  {
    name: "Arshia Bajaj",
    role: "Founder & Organizer",
    school: "DreamHacks @ GT",
    initials: "AB",
    color: "#00B4D8",
    photoSrc: "/crew/arshia-bajaj.png",
  },
  {
    name: "Sudhith Mannuru",
    role: "Founder & Organizer",
    school: "DreamHacks @ GT",
    initials: "SM",
    color: "#FFB703",
    photoSrc: "/crew/sudhith-mannuru.png",
  },
];

export interface Mentor {
  name: string;
  expertise: string;
  initials: string;
  photoSrc?: string;
}

export const MENTORS: Mentor[] = [
  {
    name: "Karthik",
    expertise: "Mentor & Judge",
    initials: "K",
    photoSrc: "/judges/karthik.png",
  },
];

export interface Judge {
  name: string;
  role: string;
  initials: string;
  photoSrc?: string;
}

export const JUDGES: Judge[] = [
  {
    name: "Karthik",
    role: "Judge & Mentor",
    initials: "K",
    photoSrc: "/judges/karthik.png",
  },
  {
    name: "Rashia Dehnia",
    role: "Judge",
    initials: "RD",
    photoSrc: "/judges/rashia-dehnia.png",
  },
];

export const JUDGE_APPLICATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSffQpdp51aR4aNfUS77LKi6QRdyKNO8xXakwUmrMcl5dSjenw/viewform?usp=publish-editor";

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
    title: "Marketplace Isle",
    zone: "Smart Sales, Marketing & E-Commerce",
    level: "All levels",
    description:
      "Build tools for smarter selling — storefronts, campaigns, recommendation engines, and commerce experiences.",
    icon: ShoppingBag,
    color: "#E65100",
  },
  {
    title: "Oracle Lagoon",
    zone: "AI, Automation & Logic",
    level: "All levels",
    description:
      "Create with AI, automate workflows, and design systems that think — chatbots, agents, and smart logic.",
    icon: Brain,
    color: "#0077B6",
  },
  {
    title: "Castaway Cove",
    zone: "Inclusive Communities & Sustainability",
    level: "Beginner friendly",
    description:
      "Build for people and the planet — accessibility, community tools, green tech, and social impact.",
    icon: Leaf,
    color: "#2D6A4F",
    iconSrc: BRAND_SUSTAINABILITY_IMAGE,
  },
];

export interface ScheduleStop {
  time: string;
  title: string;
  icon: string;
}

export const EXPEDITION_SCHEDULE: ScheduleStop[] = [
  { time: "9:00 – 9:30 AM", title: "Check-in & Breakfast", icon: "camp" },
  { time: "9:30 – 9:50 AM", title: "Opening Ceremony & Sponsor Welcome", icon: "party" },
  { time: "9:50 – 10:00 AM", title: "Team Formation / Hacking Begins", icon: "code" },
  { time: "10:00 – 10:30 AM", title: "Workshop #1 — Women at STEM @ GT", icon: "book" },
  { time: "10:30 – 11:45 AM", title: "Hacking", icon: "code" },
  { time: "11:45 AM – 12:15 PM", title: "Workshop #2 — ByteFight", icon: "book" },
  { time: "12:15 – 1:00 PM", title: "Lunch", icon: "food" },
  { time: "1:00 – 2:00 PM", title: "Georgia Tech Campus Tour", icon: "mentor" },
  { time: "2:00 – 2:30 PM", title: "Workshop #3 — ProjectAAL", icon: "book" },
  { time: "2:30 – 4:45 PM", title: "Final Hacking & Mentor Sessions", icon: "mentor" },
  { time: "4:45 – 5:15 PM", title: "Project Submission & Expo Setup", icon: "clock" },
  { time: "5:15 – 5:45 PM", title: "Judging & Project Expo", icon: "prize" },
  { time: "5:45 – 6:00 PM", title: "Awards Ceremony & Closing Remarks", icon: "party" },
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
      "DreamHacks is for high school students from schools across Georgia. Capacity is about 150 students.",
  },
  {
    question: "Where and when is the event?",
    answer:
      "Sunday, August 30, 2026 from 9:00 AM to 6:00 PM at the Instructional Center, 759 Ferst Drive N.W., Atlanta, GA 30318. It is a single-day event — no overnight stay.",
  },
  {
    question: "How do I contact organizers?",
    answer:
      "Reach founders Sudhith Mannuru (Sudhithmannuru@gmail.com · 470-446-9675) or Arshia Bajaj (Arshiabajaj2022@gmail.com · (205) 223-8228). We're happy to answer parent questions.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "I thought hackathons were only for genius coders. DreamHacks proved me wrong — I built my first app and made friends from three different schools!",
    author: "Jamie L.",
    role: "Sophomore · Alpharetta HS",
  },
  {
    quote: "Building DreamHacks with my co-founder has been the adventure of a lifetime — high schoolers running a real event at Georgia Tech.",
    author: "Arshia B.",
    role: "Founder & Organizer",
  },
  {
    quote: "The mentors actually explained things without making me feel dumb. Best day of my junior year.",
    author: "Dev R.",
    role: "Junior · Wheeler HS",
  },
];

export const MLH_BADGE_SRC = "/sponsors/mlh-2026-badge.png";
export const MLH_CODE_OF_CONDUCT_URL = "https://mlh.io/code-of-conduct";

export const SPONSORS = [
  { name: "MLH", abbr: "MLH", note: "Official 2026", logoSrc: MLH_BADGE_SRC },
  { name: "GitHub", abbr: "GH", note: "Partner" },
  { name: "HackCulture", abbr: "HC", note: "Bengaluru" },
  { name: "ByteFight", abbr: "BF", note: "Partner" },
  { name: "Women at STEM @ GT", abbr: "WS", note: "Partner" },
  { name: "ElevateGen", abbr: "EG", note: "Sponsor" },
  { name: "ProjectAAL", abbr: "PA", note: "Workshop" },
] as const;

export interface WorkshopHost {
  name: string;
  role: string;
  description: string;
}

export const WORKSHOP_HOSTS: WorkshopHost[] = [
  {
    name: "Women at STEM @ GT",
    role: "Workshop #1 · 10:00 – 10:30 AM",
    description: "Hands-on session led by Women at STEM @ Georgia Tech during the hackathon day.",
  },
  {
    name: "ByteFight",
    role: "Workshop #2 · 11:45 AM – 12:15 PM",
    description: "Coding competition partners hosting a workshop — plus a national online pre-hackathon event the week before.",
  },
  {
    name: "ProjectAAL",
    role: "Workshop #3 · 2:00 – 2:30 PM",
    description: "ProjectAAL joins DreamHacks to run a workshop for builders of all experience levels.",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is DreamHacks?",
    answer:
      "DreamHacks is a free high school hackathon at Georgia Tech, founded and organized by Arshia Bajaj and Sudhith Mannuru. Build projects, learn new skills, and compete for prizes — no experience required.",
  },
  {
    question: "When and where is it?",
    answer:
      "Sunday, August 30, 2026 from 9:00 AM to 6:00 PM at the Instructional Center, 759 Ferst Drive N.W., Atlanta, GA 30318.",
  },
  {
    question: "Who can apply?",
    answer:
      "Current high school students from schools across Georgia. Capacity is limited to about 150 students — fill out the interest form early.",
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
    answer: "Laptop, charger, and enthusiasm. Optional: any hardware you want to hack with. It's a day event — no overnight gear needed.",
  },
  {
    question: "What is the ByteFight pre-hackathon?",
    answer:
      "DreamHacks × ByteFight is a free national online coding competition during the week of August 22–29, 2026. Anyone 13+ can join. It is separate from the in-person hackathon — you can do either or both. Winners are recognized at DreamHacks.",
  },
  {
    question: "What can I win?",
    answer:
      "Grand prize winners can take home an Apple MacBook Neo, plus about $1,000 in prizes across tracks and challenges, and sponsor swag for participants.",
  },
];
