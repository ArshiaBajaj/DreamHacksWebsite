import type { SVGProps, ReactNode, ComponentType } from "react";

const stroke = "#1A3A4A";
const accent = "#00B4D8";
const gold = "#FFB703";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, className, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export function IslandIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M8 36c6-8 14-12 24-10 4 1 8 0 12-4v14H8V36z" fill="#2D6A4F" />
        <path d="M6 38h36v4H6z" fill={accent} opacity="0.5" />
        <circle cx="34" cy="14" r="6" fill={gold} />
        <path d="M20 28c2-6 8-10 14-8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  });
}

export function AnchorIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <circle cx="24" cy="10" r="4" stroke={stroke} strokeWidth="2" />
        <path d="M24 14v22M14 30c0 6 4.5 10 10 10s10-4 10-10M12 22h24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  });
}

export function CompassIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <circle cx="24" cy="24" r="16" stroke={stroke} strokeWidth="2" />
        <path d="M24 12l4 12-4 12-4-12 4-12z" fill={accent} />
        <path d="M24 12l-4 12 4 12 4-12-4-12z" fill={gold} />
        <circle cx="24" cy="24" r="2" fill={stroke} />
      </>
    ),
  });
}

export function LighthouseIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M20 40h8v-4h-8v4z" fill="#8B5E3C" />
        <path d="M18 18h12l-2 22H20L18 18z" fill="#E8E0D4" stroke={stroke} strokeWidth="1" />
        <path d="M16 18h16l-2-8H18l-2 8z" fill="#FFF8F0" stroke={stroke} strokeWidth="1" />
        <rect x="22" y="10" width="4" height="6" fill={gold} />
        <path d="M10 14h8M30 14h8" stroke={gold} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </>
    ),
  });
}

export function PalmIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M24 42V22" stroke="#8B5E3C" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 22c-8-6-14-2-12 4 6-2 10-1 12 2M24 22c8-6 14-2 12 4-6-2-10-1-12 2M24 26c-6-4-10 0-8 4 4-1 6 0 8-1M24 26c6-4 10 0 8 4-4-1-6 0-8-1" fill="#2D6A4F" />
      </>
    ),
  });
}

export function CampIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M10 36l14-24 14 24H10z" fill="#FF6B6B" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M24 12v24" stroke={stroke} strokeWidth="1.5" />
        <rect x="8" y="36" width="32" height="3" rx="1" fill="#8B5E3C" />
      </>
    ),
  });
}

export function PierIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <rect x="6" y="30" width="36" height="4" fill="#8B5E3C" />
        <rect x="10" y="34" width="3" height="8" fill="#6B4423" />
        <rect x="22" y="34" width="3" height="8" fill="#6B4423" />
        <rect x="34" y="34" width="3" height="8" fill="#6B4423" />
        <path d="M24 8v22M24 8l8 6H16l8-6z" fill={accent} stroke={stroke} strokeWidth="1" />
      </>
    ),
  });
}

export function ShellIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path
          d="M24 8c-10 0-16 10-16 18 0 8 6 14 16 14s16-6 16-14c0-8-6-18-16-18z"
          fill="#FFF8F0"
          stroke={stroke}
          strokeWidth="1.5"
        />
        <path d="M14 26c4 4 8 6 10 6s6-2 10-6M16 20c3 3 6 4 8 4s5-1 8-4" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  });
}

export function TrophyIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M14 12h20v8c0 6-4 10-10 10s-10-4-10-10v-8z" fill={gold} stroke={stroke} strokeWidth="1.5" />
        <path d="M14 14H8c0 4 2 6 6 8M34 14h6c0 4-2 6-6 8" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 30v4h8v-4M18 38h12v3H18z" fill={stroke} />
      </>
    ),
  });
}

export function TicketIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <rect x="6" y="14" width="36" height="20" rx="3" fill="#FFF8F0" stroke={stroke} strokeWidth="1.5" />
        <path d="M18 14v20" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="30" cy="24" r="4" fill={accent} />
      </>
    ),
  });
}

export function MapPinIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <>
        <path d="M24 6c-6 0-10 5-10 11 0 8 10 18 10 18s10-10 10-18c0-6-4-11-10-11z" fill={accent} stroke={stroke} strokeWidth="1.5" />
        <circle cx="24" cy="17" r="4" fill="white" />
      </>
    ),
  });
}

export function WaveIcon({ size = 24, className, ...props }: IconProps) {
  return base({
    size,
    className,
    ...props,
    children: (
      <path
        d="M4 28c6-6 12-6 18 0s12 6 18 0M4 36c6-6 12-6 18 0s12 6 18 0"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
  });
}

const ZONE_ICONS = {
  harbor: AnchorIcon,
  beach: CampIcon,
  jungle: PalmIcon,
  lighthouse: LighthouseIcon,
  dock: PierIcon,
  pier: CompassIcon,
} as const;

export type ZoneIconKey = keyof typeof ZONE_ICONS;

export function ZoneIcon({ name, size = 28 }: { name: ZoneIconKey; size?: number }) {
  const Icon = ZONE_ICONS[name];
  return <Icon size={size} />;
}

const SCHEDULE_ICONS: Record<string, ComponentType<IconProps>> = {
  camp: CampIcon,
  party: TrophyIcon,
  code: CompassIcon,
  book: LighthouseIcon,
  food: PalmIcon,
  mentor: PierIcon,
  clock: AnchorIcon,
  prize: TrophyIcon,
};

export function ScheduleIcon({ name, size = 32 }: { name: string; size?: number }) {
  const Icon = SCHEDULE_ICONS[name] ?? CompassIcon;
  return <Icon size={size} />;
}
