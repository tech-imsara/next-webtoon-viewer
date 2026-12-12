import { Screentone, Silhouette, SpeedLines, Sword, useSvgId } from "../primitives";

export function DungeonGateScene({ figure = "hero" }: { figure?: "heroine" | "hero" }) {
  const id = useSvgId("gate");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03100f" />
          <stop offset="60%" stopColor="#081b1a" />
          <stop offset="100%" stopColor="#020a0a" />
        </linearGradient>
        <radialGradient id={`${id}-portal`}>
          <stop offset="0%" stopColor="#c8fff3" />
          <stop offset="35%" stopColor="#5fe3c8" />
          <stop offset="70%" stopColor="#1c7d78" />
          <stop offset="100%" stopColor="#072e2e" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#63ffe0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#63ffe0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d3a37" />
          <stop offset="100%" stopColor="#0c1f1e" />
        </linearGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-bg)`} />

      <g stroke="#0f2a28" strokeWidth="3" opacity="0.8">
        {Array.from({ length: 9 }, (_, index) => (
          <line key={index} x1="0" y1={140 + index * 70} x2="720" y2={140 + index * 70} />
        ))}
        {Array.from({ length: 6 }, (_, index) => (
          <line key={`v${index}`} x1={80 + index * 120} y1="140" x2={80 + index * 120} y2="700" />
        ))}
      </g>

      <ellipse cx="360" cy="470" rx="330" ry="330" fill={`url(#${id}-glow)`} filter={`url(#${id}-blur)`} />

      <path
        d="M150,720 L150,410 A210,210 0 0 1 570,410 L570,720 Z"
        fill={`url(#${id}-stone)`}
        stroke="#2b5a54"
        strokeWidth="8"
      />
      <path
        d="M196,720 L196,420 A164,164 0 0 1 524,420 L524,720 Z"
        fill="#04100f"
        stroke="#3f8c80"
        strokeWidth="4"
      />
      <path
        d="M214,714 L214,424 A146,146 0 0 1 506,424 L506,714 Z"
        fill={`url(#${id}-portal)`}
        opacity="0.95"
      />
      <g fill="none" stroke="#d8fff7" opacity="0.35">
        <path d="M244,700 A118,118 0 0 1 476,700" strokeWidth="2" />
        <path d="M268,700 A94,94 0 0 1 452,700" strokeWidth="2" />
        <path d="M292,700 A70,70 0 0 1 428,700" strokeWidth="2" />
        <path d="M316,700 A46,46 0 0 1 404,700" strokeWidth="2" />
      </g>
      <g fill="#d8fff7" opacity="0.55">
        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index / 12) * Math.PI * 2;
          return (
            <circle
              key={index}
              cx={360 + Math.cos(angle) * 168}
              cy={470 + Math.sin(angle) * 168}
              r="3.4"
            />
          );
        })}
      </g>

      <g fill="#7dffe0" opacity="0.75">
        {[308, 344, 380, 416].map((x) => (
          <path key={x} d={`M${x},392 l7,-9 l7,9 l-7,9 Z`} opacity="0.8" />
        ))}
      </g>

      {[148, 572].map((x, index) => (
        <g key={index}>
          <rect x={x - 5} y="440" width="10" height="86" fill="#2b4a44" />
          <ellipse cx={x} cy="432" rx="44" ry="52" fill="#ffab5c" opacity="0.12" />
          <path d={`M${x},398 C${x + 20},420 ${x + 14},444 ${x},452 C${x - 14},444 ${x - 20},420 ${x},398 Z`} fill="#ffb066" />
          <path d={`M${x},414 C${x + 9},428 ${x + 6},440 ${x},444 C${x - 6},440 ${x - 9},428 ${x},414 Z`} fill="#ffe6a8" />
        </g>
      ))}

      <g fill="#0a1c1a">
        <rect x="0" y="716" width="720" height="12" />
        <rect x="96" y="728" width="528" height="16" rx="3" />
        <rect x="60" y="752" width="600" height="18" rx="3" />
        <rect x="20" y="780" width="680" height="20" rx="3" />
      </g>

      <g>
        <ellipse cx="360" cy="806" rx="120" ry="16" fill="#0b2a26" opacity="0.8" />
        <Silhouette variant={figure} x={360} y={812} scale={1.16} rim="#7dffe0" />
        <Sword x={396} y={686} angle={66} length={190} blade="#d8fff7" />
      </g>

      <ellipse cx="360" cy="790" rx="300" ry="70" fill="#63ffe0" opacity="0.08" />
      <Screentone opacity={0.05} />
    </svg>
  );
}

export function PortalGlowScene({ figure = "hero" }: { figure?: "heroine" | "hero" | "none" }) {
  const id = useSvgId("portal");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="50%" cy="48%" r="70%">
          <stop offset="0%" stopColor="#0c3b3a" />
          <stop offset="45%" stopColor="#061f20" />
          <stop offset="100%" stopColor="#01080a" />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0%" stopColor="#eafff9" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#7df7dd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7df7dd" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a8fff0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#a8fff0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-bg)`} />
      <circle cx="360" cy="450" r="330" fill={`url(#${id}-core)`} />

      <g stroke="#8ffff0" fill="none" opacity="0.5">
        <ellipse cx="360" cy="450" rx="300" ry="260" strokeWidth="2" opacity="0.25" />
        <ellipse cx="360" cy="450" rx="250" ry="212" strokeWidth="2.5" opacity="0.35" />
        <ellipse cx="360" cy="450" rx="196" ry="164" strokeWidth="3" opacity="0.45" />
        <ellipse cx="360" cy="450" rx="140" ry="116" strokeWidth="4" opacity="0.6" />
        <path d="M100,450 A260,230 0 0 1 620,450" strokeWidth="6" opacity="0.4" strokeDasharray="18 26" />
        <path d="M126,520 A238,200 0 0 1 594,520" strokeWidth="4" opacity="0.3" strokeDasharray="10 22" />
      </g>

      <g opacity="0.5">
        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index / 12) * Math.PI * 2;
          return (
            <path
              key={index}
              d={`M360,450 L${360 + Math.cos(angle) * 460},${450 + Math.sin(angle) * 400} L${360 + Math.cos(angle + 0.06) * 460},${450 + Math.sin(angle + 0.06) * 400} Z`}
              fill={`url(#${id}-ray)`}
            />
          );
        })}
      </g>

      <circle cx="360" cy="450" r="86" fill="#eafff9" opacity="0.18" />
      <circle cx="360" cy="450" r="52" fill="#eafff9" opacity="0.3" />

      <g fill="#bafff2">
        {Array.from({ length: 26 }, (_, index) => (
          <circle
            key={index}
            cx={100 + ((index * 89) % 520)}
            cy={240 + ((index * 61) % 420)}
            r={1.6 + (index % 4)}
            opacity={0.3 + (index % 5) * 0.12}
          />
        ))}
      </g>

      {figure !== "none" ? <Silhouette variant={figure} x={360} y={812} scale={0.96} rim="#d8fff7" /> : null}

      <g fill="#7df7dd" opacity="0.1">
        <ellipse cx="200" cy="800" rx="200" ry="44" />
        <ellipse cx="540" cy="820" rx="180" ry="38" />
      </g>
      <Screentone opacity={0.05} />
    </svg>
  );
}

export function ActionSlashScene({ figure = "hero" }: { figure?: "heroine" | "hero" }) {
  const id = useSvgId("slash");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="52%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#3a1420" />
          <stop offset="45%" stopColor="#1c0b13" />
          <stop offset="100%" stopColor="#050207" />
        </radialGradient>
        <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd2a1" />
          <stop offset="45%" stopColor="#ff5c72" />
          <stop offset="100%" stopColor="#ff2e6b" stopOpacity="0.1" />
        </linearGradient>
        <filter id={`${id}-glow`}>
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-bg)`} />
      <SpeedLines seed={87} count={58} opacity={0.22} color="#ffd0d8" />
      <circle cx="360" cy="450" r="220" fill="#ff4d6d" opacity="0.07" filter={`url(#${id}-glow)`} />

      <g fill="none" strokeLinecap="round">
        <path d="M96,700 C220,420 380,300 664,208" stroke={`url(#${id}-arc)`} strokeWidth="26" opacity="0.18" filter={`url(#${id}-glow)`} />
        <path d="M96,700 C220,420 380,300 664,208" stroke={`url(#${id}-arc)`} strokeWidth="7" opacity="0.95" />
        <path d="M60,520 C240,470 420,430 660,420" stroke="#ffe6c9" strokeWidth="3" opacity="0.75" />
        <path d="M130,780 C300,640 470,560 700,520" stroke="#ff8fa3" strokeWidth="2" opacity="0.5" />
      </g>

      <g transform="translate(330 700) rotate(-16)">
        <Silhouette variant={figure} x={0} y={0} scale={1.12} rim="#ffb3bf" />
        <Sword x={34} y={-142} angle={-36} length={215} />
      </g>

      <g fill="#ffe6c9">
        {Array.from({ length: 20 }, (_, index) => {
          const x = 120 + ((index * 127) % 520);
          const y = 240 + ((index * 97) % 480);
          const size = 2 + (index % 4) * 1.6;
          return <rect key={index} x={x} y={y} width={size} height={size} transform={`rotate(${index * 33} ${x} ${y})`} opacity={0.4 + (index % 5) * 0.1} />;
        })}
      </g>

      <g fill="#2a1018">
        <path d="M60,880 L120,800 L170,880 Z" opacity="0.9" />
        <path d="M560,880 L630,812 L680,880 Z" opacity="0.8" />
      </g>

      <Screentone opacity={0.05} />
    </svg>
  );
}
