interface WaveDividerProps {
  flip?: boolean;
  from?: string;
  to?: string;
  className?: string;
}

export default function WaveDivider({
  flip = false,
  from = "#E8F7FC",
  to = "#ffffff",
  className = "",
}: WaveDividerProps) {
  const gradId = `wave-grad-${from.replace("#", "")}-${to.replace("#", "")}`;
  return (
    <div
      className={`relative w-full h-12 md:h-16 -my-px pointer-events-none ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${gradId})`}
          d="M0,32 C240,64 480,0 720,32 C960,64 1200,0 1440,32 L1440,64 L0,64 Z"
        />
        <path
          fill={to}
          fillOpacity="0.5"
          d="M0,40 C360,56 720,24 1080,40 C1260,48 1380,44 1440,40 L1440,64 L0,64 Z"
        />
      </svg>
    </div>
  );
}
