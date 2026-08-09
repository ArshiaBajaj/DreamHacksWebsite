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
  "https://events.mlh.com/events/14559-dreamhacks-georgia-institute-of-technology";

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
    title: "Register",
    description: "Register on MLH — no experience needed. Spots are limited, so grab yours early.",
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
  phase?: "kickoff" | "build" | "fuel" | "finale";
}

export const EXPEDITION_SCHEDULE: ScheduleStop[] = [
  { time: "9:00 – 9:30 AM", title: "Opening Ceremony & Kickoff", icon: "party", phase: "kickoff" },
  { time: "9:30 – 10:00 AM", title: "Team Formation & Mixer", icon: "camp", phase: "kickoff" },
  { time: "10:00 – 11:00 AM", title: "Hacking & Workshop 1", icon: "book", phase: "build" },
  { time: "11:00 AM – 12:00 PM", title: "Hacking & Workshop 2", icon: "book", phase: "build" },
  { time: "12:00 – 12:45 PM", title: "Lunch & Sponsor Expo", icon: "food", phase: "fuel" },
  { time: "12:45 – 1:45 PM", title: "Hacking & Workshop 3", icon: "code", phase: "build" },
  { time: "1:45 – 2:45 PM", title: "Hacking & Workshop 4", icon: "code", phase: "build" },
  { time: "2:45 – 4:45 PM", title: "Main Hacking Phase & Final Polish", icon: "mentor", phase: "build" },
  { time: "4:45 – 5:45 PM", title: "In-Person Judging & Pitch Slots", icon: "prize", phase: "finale" },
  { time: "5:45 – 6:00 PM", title: "Closing Ceremony & Awards", icon: "party", phase: "finale" },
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

export type SponsorTier = "featured" | "partner";

export interface Sponsor {
  name: string;
  abbr: string;
  note?: string;
  logoSrc?: string;
  logoKey?: "aws" | "infosys" | "emergent";
  tier?: SponsorTier;
}

export const FEATURED_SPONSORS: Sponsor[] = [
  { name: "AWS", abbr: "AWS", note: "Cloud Sponsor", logoKey: "aws", tier: "featured" },
  { name: "Infosys", abbr: "INF", note: "Title Partner", logoKey: "infosys", tier: "featured" },
  { name: "Emergent", abbr: "EMG", note: "Innovation Sponsor", logoKey: "emergent", tier: "featured" },
];

export const SPONSORS: Sponsor[] = [
  ...FEATURED_SPONSORS,
  { name: "MLH", abbr: "MLH", note: "Official 2026", logoSrc: MLH_BADGE_SRC, tier: "partner" },
  { name: "GitHub", abbr: "GH", note: "Partner", tier: "partner" },
  { name: "HackCulture", abbr: "HC", note: "Bengaluru", tier: "partner" },
  { name: "ByteFight", abbr: "BF", note: "Partner", tier: "partner" },
  { name: "Women at STEM @ GT", abbr: "WS", note: "Partner", tier: "partner" },
  { name: "ElevateGen", abbr: "EG", note: "Sponsor", tier: "partner" },
  { name: "ProjectAAL", abbr: "PA", note: "Workshop", tier: "partner" },
];

export interface WorkshopHost {
  name: string;
  role: string;
  description: string;
}

export const WORKSHOP_HOSTS: WorkshopHost[] = [
  {
    name: "Women at STEM @ GT",
    role: "Workshop 1 · 10:00 – 11:00 AM",
    description: "Hands-on session led by Women at STEM @ Georgia Tech during the morning build window.",
  },
  {
    name: "ByteFight",
    role: "Workshop 2 · 11:00 AM – 12:00 PM",
    description: "Coding competition partners hosting a workshop — plus a national online pre-hackathon the week before.",
  },
  {
    name: "ProjectAAL",
    role: "Workshop 3 · 12:45 – 1:45 PM",
    description: "ProjectAAL joins DreamHacks to run a workshop for builders of all experience levels.",
  },
  {
    name: "Sponsor Workshop",
    role: "Workshop 4 · 1:45 – 2:45 PM",
    description: "Final afternoon workshop before the main hacking phase — host announced closer to the event.",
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
      "Current high school students from schools across Georgia. Capacity is limited to about 150 students — register early on MLH.",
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
      "Grand prize winners can take home Apple AirPods (4th gen), plus about $1,000 in prizes across tracks and challenges, and sponsor swag for participants.",
  },
];
