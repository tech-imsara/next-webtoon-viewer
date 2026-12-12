import type { CharacterKey, Expression } from "@/lib/webtoon/types";
import { Bokeh, Screentone, useSvgId } from "./primitives";

type HairStyle = "wavy-long" | "straight-long" | "neat-short" | "messy-short" | "soft-short";

interface CharacterArt {
  hair: string;
  hairHi: string;
  hairDeep: string;
  skin: string;
  skinShade: string;
  eye: string;
  coat: string;
  shirt: string;
  accent: string;
  bgFrom: string;
  bgTo: string;
  light: string;
  hairStyle: HairStyle;
}

const characters: Record<CharacterKey, CharacterArt> = {
  seo: {
    hair: "#3a2a33",
    hairHi: "#6f4d59",
    hairDeep: "#221820",
    skin: "#f8dfd1",
    skinShade: "#e0af9c",
    eye: "#6b3f47",
    coat: "#1d2436",
    shirt: "#f1e9db",
    accent: "#ff7d8f",
    bgFrom: "#191222",
    bgTo: "#3b2233",
    light: "#ffb9a9",
    hairStyle: "wavy-long",
  },
  dohyun: {
    hair: "#1a2030",
    hairHi: "#3f4a5f",
    hairDeep: "#0c1019",
    skin: "#f2d7c5",
    skinShade: "#d6a992",
    eye: "#33445f",
    coat: "#111722",
    shirt: "#e8e3da",
    accent: "#8fb6ff",
    bgFrom: "#0c121e",
    bgTo: "#1f2c44",
    light: "#aec8ff",
    hairStyle: "neat-short",
  },
  jun: {
    hair: "#2c221d",
    hairHi: "#5a4639",
    hairDeep: "#191310",
    skin: "#f3d7c4",
    skinShade: "#d9ab93",
    eye: "#4a3526",
    coat: "#16292a",
    shirt: "#dee2dc",
    accent: "#63d7bd",
    bgFrom: "#0a1919",
    bgTo: "#14332f",
    light: "#93f2dc",
    hairStyle: "messy-short",
  },
  hae: {
    hair: "#2c1f28",
    hairHi: "#634657",
    hairDeep: "#1b1319",
    skin: "#fae4d6",
    skinShade: "#e2b49e",
    eye: "#5a3a45",
    coat: "#2a2438",
    shirt: "#f4eadc",
    accent: "#ffb26b",
    bgFrom: "#191426",
    bgTo: "#3a2b3e",
    light: "#ffd7a8",
    hairStyle: "straight-long",
  },
  min: {
    hair: "#4a3527",
    hairHi: "#7d5c40",
    hairDeep: "#2e2017",
    skin: "#f7dcc8",
    skinShade: "#ddb39a",
    eye: "#4a5a3a",
    coat: "#26313b",
    shirt: "#eceadf",
    accent: "#ffd27a",
    bgFrom: "#131a23",
    bgTo: "#2b3a42",
    light: "#ffe4b0",
    hairStyle: "soft-short",
  },
};

function isLong(style: HairStyle): boolean {
  return style === "wavy-long" || style === "straight-long";
}

function BackHair({ art }: { art: CharacterArt }) {
  if (isLong(art.hairStyle)) {
    return (
      <path
        d="M360,96 C476,96 524,190 518,340 C514,430 526,560 536,700 C538,730 510,742 484,736 C492,620 486,520 480,430 C474,344 460,300 440,282 L280,282 C260,300 246,344 240,430 C234,520 228,620 236,736 C210,742 182,730 184,700 C194,560 206,430 202,340 C196,190 244,96 360,96 Z"
        fill={art.hairDeep}
      />
    );
  }
  return (
    <path
      d="M360,110 C444,110 486,184 482,310 L478,440 C476,456 462,466 444,464 L276,464 C258,466 244,456 242,440 L238,310 C234,184 276,110 360,110 Z"
      fill={art.hairDeep}
    />
  );
}

const CROWN_LONG =
  "M226,330 C222,212 268,132 360,128 C452,132 498,212 494,330 C494,352 474,362 456,352 C430,334 396,326 360,326 C324,326 290,334 264,352 C246,362 226,352 226,330 Z";

const CROWN_SHORT =
  "M236,326 C232,208 274,132 360,128 C446,132 488,208 484,326 C484,348 464,356 448,346 C422,328 392,320 360,320 C328,320 298,328 272,346 C256,356 236,348 236,326 Z";

/** A soft fringe drawn below the crown so no skin peeks through the hairline. */
function Fringe({ art, hairFill, swept }: { art: CharacterArt; hairFill: string; swept?: boolean }) {
  return (
    <g>
      <path
        d={
          swept
            ? "M286,292 C320,322 382,324 448,284 C446,324 416,344 382,346 C350,348 310,332 286,302 Z"
            : "M276,298 C300,318 330,326 360,326 C390,326 420,318 444,298 C442,330 414,344 386,346 C370,348 350,348 334,346 C306,344 278,330 276,298 Z"
        }
        fill={hairFill}
      />
      <path d="M290,300 C318,322 340,330 358,332" fill="none" stroke={art.hairDeep} strokeWidth="2" opacity="0.35" />
    </g>
  );
}

function FrontHair({ art, hairFill }: { art: CharacterArt; hairFill: string }) {
  if (art.hairStyle === "wavy-long") {
    return (
      <g>
        <path d={CROWN_LONG} fill={hairFill} />
        <path d="M246,300 C230,410 234,540 224,676 L300,672 C286,540 278,410 288,300 Z" fill={hairFill} />
        <path d="M474,300 C490,410 486,540 496,676 L420,672 C436,540 442,410 432,300 Z" fill={hairFill} />
        <Fringe art={art} hairFill={hairFill} />
        <path d="M296,318 C304,340 306,358 300,376 C290,354 288,334 290,318 Z" fill={art.hair} />
        <path d="M408,320 C416,342 414,360 406,378 C398,356 398,336 402,320 Z" fill={art.hair} />
      </g>
    );
  }
  if (art.hairStyle === "straight-long") {
    return (
      <g>
        <path d={CROWN_LONG} fill={hairFill} />
        <path d="M246,300 C230,410 234,540 224,676 L300,672 C286,540 278,410 288,300 Z" fill={hairFill} />
        <path d="M474,300 C490,410 486,540 496,676 L420,672 C436,540 442,410 432,300 Z" fill={hairFill} />
        <Fringe art={art} hairFill={hairFill} swept />
        <path d="M330,318 C340,338 340,356 332,372 C326,352 324,332 326,318 Z" fill={art.hairDeep} opacity="0.55" />
      </g>
    );
  }
  if (art.hairStyle === "neat-short") {
    return (
      <g>
        <path d={CROWN_SHORT} fill={hairFill} />
        <path d="M254,304 C246,352 248,402 254,440 L294,436 C286,396 280,350 288,304 Z" fill={hairFill} />
        <path d="M466,304 C474,352 472,402 466,440 L426,436 C434,396 440,350 432,304 Z" fill={hairFill} />
        <Fringe art={art} hairFill={hairFill} swept />
        <path d="M352,150 C392,168 416,202 424,246 C408,210 384,180 348,162 Z" fill={art.hairHi} opacity="0.22" />
      </g>
    );
  }
  if (art.hairStyle === "messy-short") {
    return (
      <g>
        <path d={CROWN_SHORT} fill={hairFill} />
        <path d="M256,304 C248,350 250,398 256,434 L294,430 C286,392 282,348 288,304 Z" fill={hairFill} />
        <path d="M464,304 C472,350 470,398 464,434 L426,430 C434,392 438,348 432,304 Z" fill={hairFill} />
        <Fringe art={art} hairFill={hairFill} />
        <path d="M310,326 C318,350 318,368 312,384 C304,364 302,344 304,326 Z" fill={art.hair} />
        <path d="M394,330 C400,352 398,370 390,384 C384,364 384,344 388,330 Z" fill={art.hair} />
      </g>
    );
  }
  return (
    <g>
      <path d={CROWN_SHORT} fill={hairFill} />
      <path d="M256,304 C248,350 250,396 256,430 L292,426 C284,390 280,348 286,304 Z" fill={hairFill} />
      <path d="M464,304 C472,350 470,396 464,430 L428,426 C436,390 440,348 434,304 Z" fill={hairFill} />
      <Fringe art={art} hairFill={hairFill} swept />
      <path d="M330,148 C368,152 398,172 416,204 C394,182 366,168 334,164 Z" fill={art.hairHi} opacity="0.22" />
    </g>
  );
}

function Eyes({
  art,
  expression,
}: {
  art: CharacterArt;
  expression: Expression;
}) {
  const happy = expression === "smile";
  const wide = expression === "surprised";
  const firm = expression === "determined";
  const openY = wide ? 1.12 : firm ? 0.84 : 1;

  if (happy) {
    return (
      <g stroke={art.hairDeep} strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M280,400 C294,378 322,378 336,398" />
        <path d="M384,398 C398,378 426,378 440,400" />
      </g>
    );
  }

  return (
    <g>
      {[0, 1].map((side) => {
        const sign = side === 0 ? 1 : -1;
        const centerX = 306 + side * 108;
        return (
          <g key={side} transform={`translate(${centerX} 394) scale(${sign} ${openY})`}>
            <path d="M-28,0 C-20,-20 18,-22 28,-2 C18,16 -18,16 -28,0 Z" fill="#fcf6ee" />
            <ellipse cx="-2" cy="0" rx="12" ry="14.5" fill={art.eye} />
            <ellipse cx="-2" cy="1" rx="5.6" ry="7.6" fill="#15111a" />
            <circle cx="-7" cy="-6" r="4.2" fill="#fffdf8" opacity="0.95" />
            <circle cx="3" cy="7" r="2.2" fill="#fffdf8" opacity="0.45" />
            <path d="M-28,0 C-19,-22 19,-24 28,-2" fill="none" stroke={art.hairDeep} strokeWidth="5.6" strokeLinecap="round" />
            <path d="M-18,-12 C-6,-19 8,-19 20,-13" fill="none" stroke={art.hairDeep} strokeWidth="1.6" opacity="0.5" />
            <path d="M-24,12 C-12,20 12,20 24,11" fill="none" stroke={art.skinShade} strokeWidth="2" strokeLinecap="round" opacity="0.9" />
            <path d="M24,-10 L33,-16" stroke={art.hairDeep} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M26,4 L33,6" stroke={art.hairDeep} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          </g>
        );
      })}
    </g>
  );
}

function Brows({ art, expression }: { art: CharacterArt; expression: Expression }) {
  const raised = expression === "surprised";
  const sad = expression === "sad";
  const firm = expression === "determined";
  const offset = raised ? -13 : firm ? 4 : 0;

  return (
    <g stroke={art.hairDeep} strokeWidth="6.2" strokeLinecap="round" fill="none" transform={`translate(0 ${offset})`}>
      {sad ? (
        <>
          <path d="M276,348 C292,356 318,348 338,332" />
          <path d="M444,348 C428,356 402,348 382,332" />
        </>
      ) : firm ? (
        <>
          <path d="M278,342 C296,352 318,360 338,358" />
          <path d="M442,342 C424,352 402,360 382,358" />
        </>
      ) : (
        <>
          <path d="M278,350 C294,336 320,336 338,344" />
          <path d="M442,350 C426,336 400,336 382,344" />
        </>
      )}
    </g>
  );
}

function Mouth({ art, expression }: { art: CharacterArt; expression: Expression }) {
  if (expression === "surprised") {
    return (
      <g>
        <ellipse cx="360" cy="508" rx="12" ry="15" fill="#9d4f58" />
        <ellipse cx="360" cy="514" rx="7.5" ry="7" fill="#6d2c35" opacity="0.8" />
      </g>
    );
  }
  if (expression === "sad") {
    return (
      <path d="M340,512 C352,500 368,500 380,512" fill="none" stroke="#b0656d" strokeWidth="4.2" strokeLinecap="round" />
    );
  }
  if (expression === "determined") {
    return (
      <g>
        <path d="M340,504 C352,508 368,508 380,504" fill="none" stroke="#a85a63" strokeWidth="5" strokeLinecap="round" />
        <path d="M348,512 C356,516 364,516 372,512" fill="none" stroke={art.skinShade} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    );
  }
  if (expression === "smile" || expression === "blush") {
    return (
      <g>
        <path d="M334,498 C348,520 372,520 386,498" fill="#b2606a" stroke="#a8555f" strokeWidth="2" strokeLinecap="round" />
        <path d="M344,508 C354,514 366,514 376,508" fill="#e8a3a8" opacity="0.8" />
      </g>
    );
  }
  return (
    <g>
      <path d="M340,502 C352,510 368,510 380,502" fill="none" stroke="#b0656d" strokeWidth="4" strokeLinecap="round" />
      <path d="M350,512 C356,515 364,515 370,512" fill="none" stroke={art.skinShade} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

export function CloseUpScene({
  character,
  expression = "calm",
}: {
  character: CharacterKey;
  expression?: Expression;
}) {
  const id = useSvgId("face");
  const art = characters[character];
  const blush = expression === "blush" || expression === "smile";
  const hairFill = `url(#${id}-hair)`;

  return (
    <svg
      viewBox="0 0 720 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={art.bgFrom} />
          <stop offset="100%" stopColor={art.bgTo} />
        </linearGradient>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={art.hair} />
          <stop offset="62%" stopColor={art.hair} />
          <stop offset="100%" stopColor={art.hairDeep} />
        </linearGradient>
        <radialGradient id={`${id}-skin`} cx="46%" cy="32%" r="72%">
          <stop offset="0%" stopColor={art.skin} />
          <stop offset="72%" stopColor={art.skin} />
          <stop offset="100%" stopColor={art.skinShade} />
        </radialGradient>
        <linearGradient id={`${id}-faceShade`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor={art.skinShade} stopOpacity="0.28" />
          <stop offset="40%" stopColor={art.skinShade} stopOpacity="0" />
          <stop offset="100%" stopColor="#2a1418" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor={art.light} stopOpacity="0.45" />
          <stop offset="100%" stopColor={art.light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={art.coat} />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
        <clipPath id={`${id}-faceClip`}>
          <path d="M360,152 C436,152 474,222 472,332 C470,450 420,544 360,570 C300,544 250,450 248,332 C246,222 284,152 360,152 Z" />
        </clipPath>
        <filter id={`${id}-soft`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${id}-rim`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>

      <rect width="720" height="900" fill={`url(#${id}-bg)`} />
      <circle cx="110" cy="140" r="300" fill={`url(#${id}-glow)`} opacity="0.5" />
      <Bokeh seed={character.length * 13 + 5} count={14} color={art.light} opacity={0.16} />

      <g stroke={art.light} strokeWidth="2" opacity="0.13">
        <line x1="40" y1="0" x2="220" y2="900" />
        <line x1="120" y1="0" x2="300" y2="900" />
        <line x1="620" y1="0" x2="440" y2="900" />
      </g>

      <BackHair art={art} />

      {/* shoulders */}
      <path
        d="M360,596 C296,600 246,636 214,702 C192,746 186,812 184,900 L536,900 C534,812 528,746 506,702 C474,636 424,600 360,596 Z"
        fill={`url(#${id}-coat)`}
      />
      {/* shirt collar */}
      <path d="M336,602 C344,624 376,624 384,602 L392,622 L360,690 L328,622 Z" fill={art.shirt} />
      <path d="M336,602 C344,624 376,624 384,602" fill="none" stroke={art.skinShade} strokeWidth="2" opacity="0.4" />
      {/* coat lapels */}
      <path d="M304,604 L360,738 L332,760 L268,644 Z" fill="#05070c" opacity="0.8" />
      <path d="M416,604 L360,738 L388,760 L452,644 Z" fill="#05070c" opacity="0.8" />
      <path d="M336,762 L360,748 L384,762 L360,790 Z" fill="#02040a" opacity="0.5" />
      <path d="M184,900 C196,818 210,762 238,724" fill="none" stroke={art.accent} strokeWidth="2.2" opacity="0.28" />
      <path d="M536,900 C524,818 510,762 482,724" fill="none" stroke={art.light} strokeWidth="2" opacity="0.2" />

      {/* neck */}
      <path d="M326,520 L394,520 L394,584 C394,610 326,610 326,584 Z" fill={`url(#${id}-skin)`} />
      <path d="M326,532 C344,572 376,572 394,532 L394,584 C394,610 326,610 326,584 Z" fill={art.skinShade} opacity="0.65" />
      <path d="M318,592 C342,616 378,616 402,592 C396,606 382,614 360,614 C338,614 324,606 318,592 Z" fill="#1a0f12" opacity="0.22" />

      {/* face */}
      <path
        d="M360,152 C436,152 474,222 472,332 C470,450 420,544 360,570 C300,544 250,450 248,332 C246,222 284,152 360,152 Z"
        fill={`url(#${id}-skin)`}
      />
      <g clipPath={`url(#${id}-faceClip)`}>
        <rect x="246" y="150" width="230" height="430" fill={`url(#${id}-faceShade)`} />
        <path
          d="M252,300 C282,262 320,244 360,240 C400,244 438,262 468,300 C466,332 450,346 428,336 C408,312 386,300 360,300 C334,300 312,312 292,336 C270,346 254,332 252,300 Z"
          fill={art.hairDeep}
          opacity="0.16"
          filter={`url(#${id}-soft)`}
        />
        <ellipse cx="304" cy="486" rx="32" ry="15" fill={art.skinShade} opacity="0.22" filter={`url(#${id}-soft)`} />
        <ellipse cx="420" cy="486" rx="28" ry="13" fill={art.skinShade} opacity="0.18" filter={`url(#${id}-soft)`} />
      </g>

      {/* ears */}
      <ellipse cx="248" cy="376" rx="13" ry="21" fill={art.skin} />
      <ellipse cx="472" cy="376" rx="13" ry="21" fill={art.skin} />
      <path d="M248,364 C254,372 254,384 248,390" fill="none" stroke={art.skinShade} strokeWidth="2.2" opacity="0.85" />
      <path d="M472,364 C466,372 466,384 472,390" fill="none" stroke={art.skinShade} strokeWidth="2.2" opacity="0.85" />

      <Brows art={art} expression={expression} />
      <Eyes art={art} expression={expression} />

      {/* nose */}
      <path d="M356,428 C366,444 372,454 361,461" fill="none" stroke={art.skinShade} strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="352" cy="462" rx="8" ry="3.2" fill={art.skinShade} opacity="0.32" />
      <path d="M366,436 C369,442 369,447 366,451" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.22" />

      <Mouth art={art} expression={expression} />

      {blush ? (
        <g>
          {(expression === "blush" ? [282, 438] : [292, 428]).map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="468" rx="30" ry="14" fill={art.accent} opacity="0.24" filter={`url(#${id}-soft)`} />
              {expression === "blush" ? (
                <g stroke={art.accent} strokeWidth="2.8" strokeLinecap="round" opacity="0.38">
                  <line x1={x - 12} y1="474" x2={x - 5} y2="462" />
                  <line x1={x - 1} y1="476" x2={x + 6} y2="464" />
                  <line x1={x + 10} y1="478" x2={x + 17} y2="466" />
                </g>
              ) : null}
            </g>
          ))}
        </g>
      ) : null}

      {expression === "sad" ? (
        <g>
          <ellipse cx="300" cy="432" rx="7" ry="9" fill="#cfe6ff" opacity="0.75" />
          <ellipse cx="298" cy="429" rx="2.6" ry="3" fill="#ffffff" opacity="0.9" />
          <path d="M300,441 L302,456" stroke="#cfe6ff" strokeWidth="2" opacity="0.45" />
        </g>
      ) : null}

      <FrontHair art={art} hairFill={hairFill} />

      {/* rim light */}
      <g fill="none" stroke={art.light} strokeLinecap="round">
        <path d="M470,286 C482,376 458,486 412,548" strokeWidth="5" opacity="0.5" filter={`url(#${id}-rim)`} />
        <path d="M470,286 C482,376 458,486 412,548" strokeWidth="1.4" opacity="0.6" />
        <path d="M486,330 C496,424 466,520 424,586" strokeWidth="2" opacity="0.28" />
        <path d="M252,306 C244,382 258,458 290,512" strokeWidth="2" opacity="0.2" />
      </g>

      {/* loose strands */}
      <g stroke={art.hairHi} strokeWidth="2.2" fill="none" opacity="0.6" strokeLinecap="round">
        <path d="M286,190 C298,168 316,152 338,144" />
        <path d="M446,186 C436,166 418,148 396,142" />
        <path d="M268,396 C264,428 266,454 272,478" opacity="0.4" />
        <path d="M454,396 C458,428 456,454 450,478" opacity="0.4" />
        <path d="M336,146 C330,172 328,200 332,228" opacity="0.3" />
      </g>

      <Screentone opacity={0.05} />
      <rect x="0" y="0" width="720" height="110" fill="#05070c" opacity="0.2" />
      <rect x="0" y="806" width="720" height="94" fill="#05070c" opacity="0.28" />
    </svg>
  );
}
