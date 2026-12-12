import {
  Bokeh,
  Rain,
  Screentone,
  StarField,
  useSvgId,
} from "../primitives";

export function OfficeNightScene({ figure = "none" }: { figure?: "heroine" | "hero" | "none" }) {
  const id = useSvgId("office");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060a12" />
          <stop offset="60%" stopColor="#0c141f" />
          <stop offset="100%" stopColor="#131c28" />
        </linearGradient>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14304a" />
          <stop offset="100%" stopColor="#0a1a2b" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#7fc7ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7fc7ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1420" />
          <stop offset="100%" stopColor="#05080e" />
        </linearGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-wall)`} />

      <g stroke="#101a28" strokeWidth="2" opacity="0.8">
        <line x1="0" y1="120" x2="720" y2="120" />
        <line x1="0" y1="96" x2="720" y2="96" />
      </g>

      <g>
        <circle cx="120" cy="180" r="34" fill="#0d1622" stroke="#22344a" strokeWidth="3" />
        <line x1="120" y1="180" x2="120" y2="158" stroke="#4d6b8a" strokeWidth="3" strokeLinecap="round" />
        <line x1="120" y1="180" x2="138" y2="188" stroke="#4d6b8a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="120" cy="180" r="3" fill="#7aa6c9" />
      </g>

      <g>
        <rect x="462" y="150" width="214" height="330" rx="4" fill="#0a1220" stroke="#1d2a3c" strokeWidth="6" />
        <clipPath id={`${id}-winclip`}>
          <rect x="470" y="158" width="198" height="314" />
        </clipPath>
        <g clipPath={`url(#${id}-winclip)`}>
          <rect x="470" y="158" width="198" height="314" fill="#0b1530" />
          <StarField seed={29} count={26} opacity={0.7} />
          <g fill="#0a1020">
            {[0, 1, 2, 3, 4].map((index) => (
              <rect
                key={index}
                x={470 + index * 42}
                y={330 - ((index * 37) % 90)}
                width="34"
                height={200}
              />
            ))}
          </g>
          <g fill="#ffd88f">
            {Array.from({ length: 34 }, (_, index) => (
              <rect
                key={index}
                x={476 + ((index * 53) % 180)}
                y={300 + ((index * 31) % 150)}
                width="4"
                height="6"
                opacity={0.3 + ((index * 17) % 60) / 100}
              />
            ))}
          </g>
        </g>
        <line x1="569" y1="158" x2="569" y2="472" stroke="#1d2a3c" strokeWidth="5" />
      </g>

      <ellipse cx="470" cy="560" rx="300" ry="200" fill={`url(#${id}-glow)`} />

      <g>
        <rect x="356" y="452" width="256" height="164" rx="8" fill="#0b1019" stroke="#243244" strokeWidth="5" />
        <rect x="366" y="462" width="236" height="132" rx="4" fill={`url(#${id}-screen)`} />
        <g opacity="0.9">
          {[
            { w: 96, color: "#7fe3c6" },
            { w: 140, color: "#8fb8ff" },
            { w: 66, color: "#ffd166" },
            { w: 120, color: "#ff8fa3" },
            { w: 84, color: "#8fb8ff" },
            { w: 152, color: "#7fe3c6" },
            { w: 58, color: "#ffd166" },
          ].map((line, index) => (
            <g key={index}>
              <rect
                x={378 + (index % 3) * 8}
                y={474 + index * 17}
                width={line.w}
                height="6"
                rx="3"
                fill={line.color}
                opacity={0.55}
              />
              <rect
                x={378 + (index % 3) * 8 + line.w + 8}
                y={474 + index * 17}
                width={26 + (index % 4) * 12}
                height="6"
                rx="3"
                fill="#5f7894"
                opacity="0.5"
              />
            </g>
          ))}
        </g>
        <rect x="470" y="616" width="28" height="24" fill="#131c28" />
        <rect x="438" y="638" width="92" height="10" rx="5" fill="#1a2635" />
        <rect x="572" y="448" width="34" height="26" rx="3" fill="#f2d36b" opacity="0.85" transform="rotate(6 589 461)" />
        <rect x="366" y="440" width="26" height="18" rx="3" fill="#ff9db1" opacity="0.8" transform="rotate(-7 379 449)" />
      </g>

      <path d="M0,660 L720,660 L720,900 L0,900 Z" fill={`url(#${id}-floor)`} />
      <rect x="0" y="648" width="720" height="16" fill="#1b2635" />
      <rect x="0" y="664" width="720" height="6" fill="#0a111b" />

      {figure !== "none" ? (
        <g>
          <rect x="132" y="596" width="166" height="210" rx="30" fill="#070d15" />
          <rect x="146" y="586" width="138" height="120" rx="26" fill="#0a121c" />
          <path
            d="M214,592 C252,600 274,636 276,700 L276,762 L152,762 L152,700 C154,636 176,600 214,592 Z"
            fill="#03060b"
          />
          <circle cx="214" cy="550" r="35" fill="#03060b" />
          <path d="M178,548 C178,510 250,510 250,548 C242,524 226,514 214,514 C202,514 186,524 178,548 Z" fill="#03060b" />
          {figure === "heroine" ? (
            <path d="M180,556 C160,584 154,630 158,672 L196,672 C190,626 190,590 200,566 Z" fill="#03060b" />
          ) : null}
          <path d="M158,700 C164,652 178,620 198,604" stroke="#7fc7ff" strokeWidth="2.4" opacity="0.16" fill="none" />
          <path d="M270,700 C264,652 250,620 230,604" stroke="#7fc7ff" strokeWidth="2" opacity="0.1" fill="none" />
        </g>
      ) : null}

      <g>
        <ellipse cx="336" cy="642" rx="26" ry="6" fill="#05080e" opacity="0.6" />
        <path d="M312,604 L360,604 L354,646 L318,646 Z" fill="#1e2a38" />
        <path d="M312,604 L360,604 L358,614 L314,614 Z" fill="#2b3a4c" />
        <path d="M312,618 C300,616 300,632 314,630" fill="none" stroke="#2b3a4c" strokeWidth="5" />
        <g stroke="#8aa6bd" strokeWidth="2" opacity="0.35" strokeLinecap="round" fill="none">
          <path d="M326,598 C320,588 332,582 328,572" />
          <path d="M342,598 C336,586 348,580 344,570" />
        </g>
      </g>

      <g opacity="0.5" fill="#1a2737">
        <rect x="596" y="608" width="86" height="40" rx="3" transform="rotate(-4 639 628)" />
        <rect x="606" y="600" width="70" height="10" rx="2" fill="#243449" transform="rotate(-4 641 605)" />
      </g>

      <Screentone opacity={0.05} />
      <rect width="720" height="900" fill="#02060d" opacity="0.35" />
    </svg>
  );
}

export function ReadingRoomScene({ figure = "none" }: { figure?: "heroine" | "hero" | "none" }) {
  const id = useSvgId("room");
  const random = (() => {
    let state = 991;
    return () => {
      state = (state * 1103515245 + 12345) % 2147483648;
      return state / 2147483648;
    };
  })();
  const bookColors = ["#8c4a3c", "#4b6b5a", "#7a6a3f", "#5b4a6e", "#a3604a", "#3e5a6b"];

  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d1512" />
          <stop offset="100%" stopColor="#2c201a" />
        </linearGradient>
        <linearGradient id={`${id}-shelf`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2820" />
          <stop offset="100%" stopColor="#221713" />
        </linearGradient>
        <radialGradient id={`${id}-lamp`}>
          <stop offset="0%" stopColor="#ffd79a" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#ffb45f" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ff9c4a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-vignette`} cx="45%" cy="45%" r="70%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-wall)`} />
      <g stroke="#372620" strokeWidth="2" opacity="0.6">
        {Array.from({ length: 8 }, (_, index) => (
          <line key={index} x1="0" y1={110 + index * 76} x2="720" y2={110 + index * 76} />
        ))}
      </g>

      <g>
        <rect x="68" y="140" width="540" height="420" rx="6" fill={`url(#${id}-shelf)`} stroke="#4b3428" strokeWidth="8" />
        {[0, 1, 2, 3].map((shelf) => (
          <g key={shelf}>
            <rect x="76" y={160 + shelf * 100} width="524" height="8" fill="#54392c" />
            {(() => {
              let cursor = 84;
              const books: { x: number; w: number; h: number; color: string }[] = [];
              while (cursor < 586) {
                const w = 8 + random() * 14;
                const h = 52 + random() * 30;
                books.push({
                  x: cursor,
                  w,
                  h,
                  color: bookColors[Math.floor(random() * bookColors.length)] ?? "#8c4a3c",
                });
                cursor += w + 2 + random() * 4;
              }
              return books.map((book, index) => (
                <rect
                  key={index}
                  x={book.x}
                  y={160 + shelf * 100 - book.h}
                  width={book.w}
                  height={book.h}
                  rx="2"
                  fill={book.color}
                  opacity={0.85}
                />
              ));
            })()}
          </g>
        ))}
      </g>

      <g>
        <rect x="566" y="470" width="8" height="180" fill="#3c2a20" />
        <path d="M536,486 L604,486 L590,430 L550,430 Z" fill="#c9a06a" opacity="0.9" />
        <ellipse cx="570" cy="490" rx="120" ry="120" fill={`url(#${id}-lamp)`} />
        <circle cx="570" cy="492" r="10" fill="#ffe0ab" />
      </g>

      <path d="M0,646 L720,646 L720,900 L0,900 Z" fill="#160f0c" />
      <rect x="0" y="636" width="720" height="14" fill="#3a2820" />

      <g>
        <path d="M236,640 L436,640 L420,660 L252,660 Z" fill="#4a3327" />
        <path d="M250,610 L350,610 L350,640 L250,640 Z" fill="#efe3cd" transform="rotate(-3 300 625)" />
        <path d="M352,610 L452,610 L452,640 L352,640 Z" fill="#f6ecda" transform="rotate(3 402 625)" />
        <line x1="350" y1="608" x2="350" y2="644" stroke="#cbb89a" strokeWidth="3" />
        <g stroke="#9a8a72" strokeWidth="1.4" opacity="0.7">
          <line x1="262" y1="620" x2="336" y2="618" />
          <line x1="262" y1="628" x2="336" y2="626" />
          <line x1="364" y1="618" x2="440" y2="620" />
          <line x1="364" y1="626" x2="440" y2="628" />
        </g>
      </g>

      <g>
        <ellipse cx="490" cy="632" rx="30" ry="7" fill="#0b0705" opacity="0.55" />
        <path d="M466,596 L514,596 L508,634 L472,634 Z" fill="#5b4234" />
        <path d="M466,596 L514,596 L512,605 L468,605 Z" fill="#755644" />
      </g>

      {figure !== "none" ? (
        <g>
          <path
            d="M120,660 C150,626 200,614 240,626 L252,760 L128,760 Z"
            fill="#120c09"
          />
          <circle cx="188" cy="586" r="30" fill="#120c09" />
          <path d="M156,588 C156,556 220,556 220,588 C212,568 196,560 188,560 C180,560 164,568 156,588 Z" fill="#120c09" />
        </g>
      ) : null}

      <Bokeh seed={7} count={9} color="#ffcf9a" opacity={0.14} />
      <Screentone opacity={0.06} />
      <rect width="720" height="900" fill={`url(#${id}-vignette)`} />
    </svg>
  );
}

export function RainWindowScene({ figure = "none" }: { figure?: "heroine" | "hero" | "none" }) {
  const id = useSvgId("rainwin");
  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d1017" />
          <stop offset="100%" stopColor="#171b24" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#132139" />
          <stop offset="60%" stopColor="#1b2b45" />
          <stop offset="100%" stopColor="#2a3247" />
        </linearGradient>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-wall)`} />
      <g stroke="#1c2331" strokeWidth="2" opacity="0.7">
        <line x1="0" y1="720" x2="720" y2="720" />
        <line x1="0" y1="748" x2="720" y2="748" />
      </g>

      <rect x="74" y="120" width="572" height="560" rx="8" fill="#131722" stroke="#2a3345" strokeWidth="14" />
      <clipPath id={`${id}-glassclip`}>
        <rect x="88" y="134" width="544" height="532" rx="2" />
      </clipPath>
      <g clipPath={`url(#${id}-glassclip)`}>
        <rect x="88" y="134" width="544" height="532" fill={`url(#${id}-glass)`} />
        <g filter={`url(#${id}-soft)`} opacity="0.8">
          <circle cx="180" cy="300" r="42" fill="#ffcf7d" />
          <circle cx="330" cy="230" r="30" fill="#7fd1ff" />
          <circle cx="470" cy="320" r="54" fill="#ff8fa3" />
          <circle cx="560" cy="240" r="26" fill="#9affe0" />
          <circle cx="250" cy="420" r="36" fill="#ffd9a1" />
        </g>
        <g fill="#0a0f1c" opacity="0.85">
          <rect x="88" y="380" width="544" height="286" />
        </g>
        <g fill="#ffd88f" opacity="0.5">
          {Array.from({ length: 40 }, (_, index) => (
            <rect
              key={index}
              x={100 + ((index * 67) % 520)}
              y={400 + ((index * 41) % 200)}
              width="5"
              height="8"
            />
          ))}
        </g>
        <g stroke="#2c3a52" strokeWidth="4" opacity="0.6">
          <line x1="360" y1="134" x2="360" y2="666" />
          <line x1="88" y1="400" x2="632" y2="400" />
        </g>
        {Array.from({ length: 34 }, (_, index) => {
          const x = 104 + ((index * 97) % 500);
          const y = 150 + ((index * 61) % 400);
          return (
            <g key={index}>
              <ellipse cx={x} cy={y} rx={3 + (index % 4)} ry={4 + (index % 5)} fill="#d9e9ff" opacity="0.35" />
              <line
                x1={x}
                y1={y + 6}
                x2={x - 2}
                y2={y + 12 + (index % 9) * 4}
                stroke="#d9e9ff"
                strokeWidth="1.4"
                opacity="0.22"
              />
            </g>
          );
        })}
        <Rain seed={57} count={60} opacity={0.22} />
      </g>

      <rect x="52" y="682" width="616" height="26" rx="4" fill="#2a3345" />
      <rect x="52" y="708" width="616" height="10" fill="#1a2230" />

      <g>
        <ellipse cx="200" cy="676" rx="20" ry="5" fill="#05070c" opacity="0.6" />
        <path d="M182,650 L220,650 L216,678 L186,678 Z" fill="#3a4152" />
        <path d="M182,650 L220,650 L218,658 L184,658 Z" fill="#4d566b" />
        <path d="M182,660 C172,658 172,670 184,668" fill="none" stroke="#4d566b" strokeWidth="4" />
      </g>

      <g transform="translate(452 604) rotate(4)">
        <rect x="0" y="0" width="86" height="76" rx="3" fill="#3a2c22" />
        <rect x="8" y="8" width="70" height="52" fill="#efe6d2" />
        <circle cx="43" cy="30" r="9" fill="#b9a891" />
        <path d="M28,52 C30,40 36,36 43,36 C50,36 56,40 58,52 Z" fill="#b9a891" />
        <rect x="8" y="66" width="70" height="6" fill="#2a1f18" opacity="0.4" />
      </g>

      {figure !== "none" ? (
        <g opacity="0.95">
          <circle cx="590" cy="560" r="26" fill="#0a0d14" />
          <path d="M552,700 C552,650 570,600 590,590 C610,600 628,650 628,700 Z" fill="#0a0d14" />
        </g>
      ) : null}

      <Screentone opacity={0.05} />
      <rect width="720" height="900" fill="#05070c" opacity="0.32" />
    </svg>
  );
}
