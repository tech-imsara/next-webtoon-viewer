import {
  Bokeh,
  CitySkyline,
  GroundShadow,
  Rain,
  Screentone,
  Silhouette,
  StarField,
  useSvgId,
} from "../primitives";
import type { FigureCount } from "@/lib/webtoon/types";

function Figures({ figures, y }: { figures: FigureCount; y: number }) {
  if (figures === "none") return null;
  return (
    <g>
      {(figures === "heroine" || figures === "both") && (
        <>
          <GroundShadow x={352} y={y + 2} width={120} />
          <Silhouette variant="heroine" x={352} y={y} scale={0.92} rim="#ffb98a" />
        </>
      )}
      {(figures === "hero" || figures === "both") && (
        <>
          <GroundShadow x={430} y={y + 2} width={132} />
          <Silhouette variant="hero" x={430} y={y} scale={1.02} rim="#9fb8ff" />
        </>
      )}
    </g>
  );
}

export function NightSkyScene({ figures = "none" }: { figures?: FigureCount }) {
  const id = useSvgId("night");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" gradientUnits="objectBoundingBox" y2="1">
          <stop offset="0%" stopColor="#04060f" />
          <stop offset="38%" stopColor="#0d1533" />
          <stop offset="70%" stopColor="#272149" />
          <stop offset="100%" stopColor="#4c2f52" />
        </linearGradient>
        <radialGradient id={`${id}-moon`}>
          <stop offset="0%" stopColor="#fdf3d8" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#f6e6bf" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#f6e6bf" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-vignette`} cx="50%" cy="42%" r="72%">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-sky)`} />
      <StarField seed={23} count={110} />

      <circle cx="544" cy="176" r="190" fill={`url(#${id}-moon)`} />
      <circle cx="544" cy="176" r="46" fill="#f9f0d9" />
      <circle cx="529" cy="164" r="9" fill="#e6d9bb" opacity="0.7" />
      <circle cx="558" cy="192" r="6" fill="#e6d9bb" opacity="0.6" />
      <circle cx="550" cy="158" r="4" fill="#e6d9bb" opacity="0.5" />

      <g fill="#c9b6ff" opacity="0.16">
        <ellipse cx="200" cy="240" rx="150" ry="16" />
        <ellipse cx="470" cy="300" rx="190" ry="12" />
        <ellipse cx="600" cy="360" rx="120" ry="9" />
      </g>

      <path
        d="M0,556 L86,500 L162,540 L250,486 L338,548 L430,502 L512,552 L610,506 L720,556 L720,900 L0,900 Z"
        fill="#0d1026"
        opacity="0.9"
      />
      <path
        d="M0,604 L110,566 L214,606 L330,564 L444,610 L566,570 L720,612 L720,900 L0,900 Z"
        fill="#070a18"
      />
      <path
        d="M0,664 C150,626 260,650 372,632 C486,614 586,640 720,618 L720,900 L0,900 Z"
        fill="#04060d"
      />

      <g stroke="#0b0f22" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        {Array.from({ length: 26 }, (_, index) => {
          const x = 18 + index * 27;
          const height = 16 + ((index * 37) % 26);
          return <path key={index} d={`M${x},${676 - (index % 4) * 3} q4,-${height} 10,-${height + 6}`} />;
        })}
      </g>

      <Figures figures={figures} y={676} />

      <g fill="#ffe9b8">
        {Array.from({ length: 18 }, (_, index) => {
          const x = 60 + ((index * 91) % 610);
          const y = 420 + ((index * 53) % 300);
          return <circle key={index} cx={x} cy={y} r={1.8 + (index % 3) * 0.7} opacity={0.35 + (index % 5) * 0.1} />;
        })}
      </g>

      <Screentone opacity={0.05} />
      <rect width="720" height="900" fill={`url(#${id}-vignette)`} />
    </svg>
  );
}

export function RooftopDuskScene({ figures = "none" }: { figures?: FigureCount }) {
  const id = useSvgId("roof");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#20182f" />
          <stop offset="32%" stopColor="#4d2b48" />
          <stop offset="58%" stopColor="#a9494a" />
          <stop offset="78%" stopColor="#e8865a" />
          <stop offset="100%" stopColor="#f8c98d" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0%" stopColor="#fff2c4" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffb46b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ff9a5c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241a2b" />
          <stop offset="100%" stopColor="#0d0913" />
        </linearGradient>
        <linearGradient id={`${id}-railing`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2a3d" />
          <stop offset="100%" stopColor="#17101c" />
        </linearGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-sky)`} />
      <g opacity="0.55" fill="#ffd0a1">
        <ellipse cx="180" cy="300" rx="170" ry="12" />
        <ellipse cx="540" cy="250" rx="130" ry="8" />
        <ellipse cx="380" cy="360" rx="220" ry="6" />
      </g>

      <circle cx="418" cy="512" r="230" fill={`url(#${id}-sun)`} />
      <circle cx="418" cy="512" r="62" fill="#ffd79a" opacity="0.95" />

      <g fill="#1b1325" opacity="0.85">
        <path d="M0,560 L70,528 L120,556 L186,520 L262,560 L330,532 L392,562 L470,528 L546,558 L622,524 L720,556 L720,620 L0,620 Z" />
      </g>

      <CitySkyline baseY={620} seed={17} minHeight={40} maxHeight={150} color="#150e1e" windowColor="#ffca86" opacity={0.9} />

      <path d="M0,700 L720,700 L720,900 L0,900 Z" fill={`url(#${id}-floor)`} />
      <path d="M0,700 L720,700 L720,712 L0,712 Z" fill="#3b2a3e" opacity="0.65" />
      <g stroke="#241a2c" strokeWidth="2" opacity="0.6">
        {Array.from({ length: 7 }, (_, index) => (
          <line key={index} x1={0} y1={740 + index * 24} x2={720} y2={738 + index * 24} />
        ))}
      </g>

      <Figures figures={figures} y={806} />

      <g>
        {Array.from({ length: 10 }, (_, index) => (
          <rect
            key={index}
            x={index * 74 - 4}
            y={690}
            width="7"
            height="210"
            fill={`url(#${id}-railing)`}
          />
        ))}
        <rect x="0" y="700" width="720" height="9" rx="4" fill="#4a3550" />
        <rect x="0" y="762" width="720" height="6" rx="3" fill="#33243a" />
      </g>

      <g fill="#1a1020" opacity="0.9">
        <path d="M96,214 q10,-9 20,0 q-10,-4 -20,0 Z" />
        <path d="M132,198 q9,-8 18,0 q-9,-4 -18,0 Z" />
        <path d="M170,224 q8,-7 16,0 q-8,-3 -16,0 Z" />
      </g>

      <Screentone opacity={0.05} />
      <rect width="720" height="900" fill="#2a1226" opacity="0.12" />
    </svg>
  );
}

export function CityNightScene({ figures = "none" }: { figures?: FigureCount }) {
  const id = useSvgId("city");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070b1a" />
          <stop offset="55%" stopColor="#141c34" />
          <stop offset="100%" stopColor="#2c2138" />
        </linearGradient>
        <linearGradient id={`${id}-street`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101425" />
          <stop offset="100%" stopColor="#05070f" />
        </linearGradient>
        <linearGradient id={`${id}-reflect`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6f91" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff6f91" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-glow`}>
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-sky)`} />
      <StarField seed={41} count={40} opacity={0.5} />

      <CitySkyline baseY={660} seed={31} minHeight={140} maxHeight={430} color="#0b0f1c" windowColor="#ffd795" />
      <CitySkyline baseY={700} seed={77} minHeight={90} maxHeight={300} color="#070a14" windowColor="#9fc6ff" opacity={0.95} />

      <g filter={`url(#${id}-glow)`} opacity="0.85">
        <rect x="92" y="420" width="86" height="30" rx="6" fill="#ff5d7d" />
        <rect x="520" y="380" width="70" height="54" rx="6" fill="#5ce1c2" />
        <rect x="330" y="300" width="56" height="24" rx="5" fill="#ffd166" />
      </g>
      <g fontFamily="sans-serif" fontWeight="700" textAnchor="middle">
        <text x="135" y="441" fontSize="17" fill="#fff4f6">TOON</text>
        <text x="555" y="415" fontSize="16" fill="#062b25">24H</text>
        <text x="358" y="318" fontSize="13" fill="#3a2c00">CAFE</text>
      </g>

      <rect x="0" y="700" width="720" height="200" fill={`url(#${id}-street)`} />
      <g stroke="#1c2237" strokeWidth="2" opacity="0.9">
        <line x1="0" y1="742" x2="720" y2="742" />
        <line x1="0" y1="806" x2="720" y2="806" />
      </g>
      <g>
        <rect x="110" y="706" width="26" height="150" fill={`url(#${id}-reflect)`} opacity="0.5" />
        <rect x="520" y="706" width="34" height="150" fill="#5ce1c2" opacity="0.18" />
        <rect x="330" y="706" width="20" height="120" fill="#ffd166" opacity="0.16" />
      </g>

      <g opacity="0.85">
        <path d="M0,700 L720,700" stroke="#2a3350" strokeWidth="3" />
        <g stroke="#3b4670" strokeWidth="4">
          <line x1="60" y1="716" x2="60" y2="748" />
          <line x1="640" y1="716" x2="640" y2="748" />
        </g>
      </g>

      <Figures figures={figures} y={800} />
      <Rain seed={13} count={70} opacity={0.28} />
      <Screentone opacity={0.06} />
      <rect width="720" height="900" fill={`url(#${id}-reflect)`} opacity="0.14" />
    </svg>
  );
}

export function DawnRoadScene({ figures = "none" }: { figures?: FigureCount }) {
  const id = useSvgId("dawn");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1130" />
          <stop offset="35%" stopColor="#2a2a5c" />
          <stop offset="62%" stopColor="#7a4a72" />
          <stop offset="82%" stopColor="#e08a6e" />
          <stop offset="100%" stopColor="#ffcda1" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0%" stopColor="#fff3d0" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#ffb87c" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff9d67" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-road`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b2b3d" />
          <stop offset="100%" stopColor="#120d17" />
        </linearGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-sky)`} />
      <StarField seed={67} count={40} opacity={0.4} />
      <circle cx="360" cy="472" r="240" fill={`url(#${id}-sun)`} />
      <g fill="#2a2142" opacity="0.9">
        <path d="M0,520 L60,478 L120,514 L180,470 L246,516 L310,486 L372,520 L440,480 L520,518 L590,484 L660,516 L720,490 L720,560 L0,560 Z" />
      </g>
      <g fill="#1a1529">
        <path d="M0,560 L720,560 L720,566 L0,566 Z" />
        <rect x="30" y="440" width="46" height="120" />
        <rect x="96" y="470" width="34" height="90" />
        <rect x="596" y="430" width="52" height="130" />
        <rect x="662" y="462" width="40" height="98" />
      </g>

      <path d="M0,900 L720,900 L470,566 L250,566 Z" fill={`url(#${id}-road)`} />
      <path d="M250,566 L470,566 L720,900 L0,900 Z" fill="none" stroke="#4a3a4e" strokeWidth="3" opacity="0.5" />
      <g stroke="#f4d2a6" strokeWidth="3" opacity="0.55">
        <line x1="360" y1="590" x2="360" y2="610" />
        <line x1="360" y1="646" x2="360" y2="676" />
        <line x1="360" y1="726" x2="360" y2="770" />
        <line x1="360" y1="834" x2="360" y2="900" />
      </g>

      {[130, 590].map((x, index) => (
        <g key={index}>
          <rect x={x} y="470" width="5" height="130" fill="#161121" />
          <path d={`M${x + 2},470 q-20,-14 -18,-30 q18,10 18,30 Z`} fill="#161121" />
          <circle cx={x + 2} cy="470" r="34" fill="#ffca8a" opacity="0.16" />
          <circle cx={x + 2} cy="470" r="6" fill="#ffdca6" />
        </g>
      ))}

      {figures !== "none" ? (
        <g>
          <GroundShadow x={360} y={686} width={110} />
          <Silhouette variant={figures === "hero" ? "hero" : "heroine"} x={352} y={686} scale={0.55} rim="#ffc19a" />
          {figures === "both" ? (
            <Silhouette variant="hero" x={392} y={690} scale={0.6} rim="#9fb8ff" />
          ) : null}
          <path d="M352,690 L300,900 L330,900 L360,742 Z" fill="#0b0811" opacity="0.45" />
        </g>
      ) : null}

      <Bokeh seed={9} count={10} color="#ffd2a1" opacity={0.18} />
      <Screentone opacity={0.05} />
    </svg>
  );
}

export function BeachDuskScene({ figures = "none" }: { figures?: FigureCount }) {
  const id = useSvgId("beach");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241b3c" />
          <stop offset="32%" stopColor="#6b3b57" />
          <stop offset="58%" stopColor="#c66a5a" />
          <stop offset="80%" stopColor="#f3a771" />
          <stop offset="100%" stopColor="#ffd9a8" />
        </linearGradient>
        <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b06a6b" />
          <stop offset="35%" stopColor="#5d4a6b" />
          <stop offset="100%" stopColor="#241f3a" />
        </linearGradient>
        <linearGradient id={`${id}-sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b5348" />
          <stop offset="100%" stopColor="#241a1d" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0%" stopColor="#fff0c4" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#ffb271" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ff9c60" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-path`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd7a0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffd7a0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-sky)`} />
      <g fill="#ffd0a1" opacity="0.45">
        <ellipse cx="210" cy="250" rx="160" ry="10" />
        <ellipse cx="520" cy="192" rx="120" ry="7" />
        <ellipse cx="405" cy="330" rx="190" ry="6" />
      </g>
      <circle cx="430" cy="452" r="210" fill={`url(#${id}-sun)`} />
      <circle cx="430" cy="452" r="54" fill="#ffe3ae" />

      <rect x="0" y="452" width="720" height="300" fill={`url(#${id}-sea)`} />
      <rect x="404" y="452" width="52" height="260" fill={`url(#${id}-path)`} />

      <g stroke="#e9b48f" strokeLinecap="round" opacity="0.5">
        {Array.from({ length: 16 }, (_, index) => {
          const y = 470 + index * 18;
          const width = 60 + index * 42;
          return (
            <line
              key={index}
              x1={360 - width / 2 + ((index % 3) * 24)}
              y1={y}
              x2={360 + width / 2}
              y2={y}
              strokeWidth={1 + (index % 3) * 0.6}
              opacity={0.5 - index * 0.022}
            />
          );
        })}
      </g>

      <path d="M0,742 C160,726 300,750 420,740 C540,730 640,748 720,736 L720,900 L0,900 Z" fill={`url(#${id}-sand)`} />
      <path d="M0,744 C170,730 320,752 460,742 C580,734 650,748 720,740" fill="none" stroke="#f0c9a1" strokeWidth="3" opacity="0.4" />

      {figures !== "none" ? (
        <g>
          <GroundShadow x={340} y={790} width={110} />
          <Silhouette
            variant={figures === "hero" ? "hero" : "heroine"}
            x={340}
            y={790}
            scale={0.72}
            rim="#ffd2a1"
          />
          {figures === "both" ? (
            <Silhouette variant="min" x={406} y={794} scale={0.76} rim="#ffe0b0" flip />
          ) : null}
        </g>
      ) : null}

      <g fill="#241a2c" opacity="0.85">
        <path d="M150,220 q11,-9 22,0 q-11,-4 -22,0 Z" />
        <path d="M182,200 q9,-8 18,0 q-9,-4 -18,0 Z" />
        <path d="M566,262 q10,-8 20,0 q-10,-4 -20,0 Z" />
      </g>

      <Bokeh seed={19} count={8} color="#ffd6ab" opacity={0.2} />
      <Screentone opacity={0.05} />
    </svg>
  );
}
