import { useId } from "react";

/** Deterministic PRNG so stars, windows and crowds never change between renders. */
export function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function useSvgId(prefix: string): string {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
}

interface StarFieldProps {
  seed?: number;
  count?: number;
  color?: string;
  opacity?: number;
}

export function StarField({
  seed = 11,
  count = 90,
  color = "#fdfcf9",
  opacity = 0.9,
}: StarFieldProps) {
  const random = seeded(seed);
  const stars = Array.from({ length: count }, () => ({
    x: random() * 720,
    y: random() * 520,
    r: random() * 1.6 + 0.4,
    o: random() * 0.75 + 0.2,
    sparkle: random() > 0.9,
  }));

  return (
    <g>
      {stars.map((star, index) =>
        star.sparkle ? (
          <g key={index} opacity={star.o * opacity}>
            <circle cx={star.x} cy={star.y} r={2.2} fill={color} />
            <path
              d={`M${star.x} ${star.y - 8} L${star.x} ${star.y + 8} M${star.x - 8} ${star.y} L${star.x + 8} ${star.y}`}
              stroke={color}
              strokeWidth={0.8}
              opacity={0.5}
            />
          </g>
        ) : (
          <circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={color}
            opacity={star.o * opacity}
          />
        ),
      )}
    </g>
  );
}

interface SkylineProps {
  baseY?: number;
  color?: string;
  windowColor?: string;
  seed?: number;
  minHeight?: number;
  maxHeight?: number;
  opacity?: number;
}

/** A layered city silhouette with lit windows. */
export function CitySkyline({
  baseY = 430,
  color = "#0d1220",
  windowColor = "#ffd98a",
  seed = 5,
  minHeight = 60,
  maxHeight = 230,
  opacity = 1,
}: SkylineProps) {
  const random = seeded(seed);
  const buildings: {
    x: number;
    width: number;
    height: number;
    windows: { x: number; y: number }[];
    antenna: boolean;
  }[] = [];

  let x = -10;
  while (x < 730) {
    const width = 28 + random() * 62;
    const height = minHeight + random() * (maxHeight - minHeight);
    const columns = Math.max(1, Math.floor(width / 16));
    const rows = Math.max(2, Math.floor(height / 26));
    const windows: { x: number; y: number }[] = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (random() > 0.45) {
          windows.push({
            x: x + 8 + column * ((width - 16) / columns),
            y: baseY - height + 14 + row * 24,
          });
        }
      }
    }
    buildings.push({
      x,
      width,
      height,
      windows,
      antenna: random() > 0.82,
    });
    x += width + 3 + random() * 10;
  }

  return (
    <g opacity={opacity}>
      {buildings.map((building, index) => (
        <g key={index}>
          <rect
            x={building.x}
            y={baseY - building.height}
            width={building.width}
            height={building.height}
            fill={color}
          />
          {building.antenna ? (
            <line
              x1={building.x + building.width / 2}
              y1={baseY - building.height}
              x2={building.x + building.width / 2}
              y2={baseY - building.height - 22}
              stroke={color}
              strokeWidth={2}
            />
          ) : null}
          {building.windows.map((window, windowIndex) => (
            <rect
              key={windowIndex}
              x={window.x}
              y={window.y}
              width={4.4}
              height={7}
              fill={windowColor}
              opacity={0.25 + ((windowIndex * 37) % 60) / 100}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

export function Bokeh({
  seed = 3,
  count = 16,
  color = "#ffe2b0",
  opacity = 0.25,
}: {
  seed?: number;
  count?: number;
  color?: string;
  opacity?: number;
}) {
  const random = seeded(seed);
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, index) => {
        const x = random() * 720;
        const y = random() * 900;
        const r = 8 + random() * 48;
        return (
          <circle key={index} cx={x} cy={y} r={r} fill={color} opacity={0.12 + random() * 0.3} />
        );
      })}
    </g>
  );
}

export function Rain({
  seed = 9,
  count = 90,
  color = "#cfe3ff",
  opacity = 0.35,
}: {
  seed?: number;
  count?: number;
  color?: string;
  opacity?: number;
}) {
  const random = seeded(seed);
  return (
    <g opacity={opacity} stroke={color} strokeWidth={1.2} strokeLinecap="round">
      {Array.from({ length: count }, (_, index) => {
        const x = random() * 760 - 20;
        const y = random() * 820;
        const length = 14 + random() * 34;
        return (
          <line
            key={index}
            x1={x}
            y1={y}
            x2={x - 6}
            y2={y + length}
            opacity={0.2 + random() * 0.7}
          />
        );
      })}
    </g>
  );
}

export function Screentone({
  color = "#ffffff",
  opacity = 0.06,
  size = 7,
}: {
  color?: string;
  opacity?: number;
  size?: number;
}) {
  const id = useSvgId("tone");
  return (
    <>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <circle cx={size / 2} cy={size / 2} r={1.1} fill={color} />
        </pattern>
      </defs>
      <rect x={0} y={0} width={720} height={900} fill={`url(#${id})`} opacity={opacity} />
    </>
  );
}

export function SpeedLines({
  color = "#ffffff",
  opacity = 0.18,
  count = 46,
  seed = 4,
}: {
  color?: string;
  opacity?: number;
  count?: number;
  seed?: number;
}) {
  const random = seeded(seed);
  return (
    <g opacity={opacity} stroke={color} strokeLinecap="round">
      {Array.from({ length: count }, (_, index) => {
        const angle = random() * Math.PI * 2;
        const inner = 120 + random() * 120;
        const outer = 520 + random() * 260;
        return (
          <line
            key={index}
            x1={360 + Math.cos(angle) * inner}
            y1={430 + Math.sin(angle) * inner}
            x2={360 + Math.cos(angle) * outer}
            y2={430 + Math.sin(angle) * outer}
            strokeWidth={0.8 + random() * 2.6}
            opacity={0.25 + random() * 0.75}
          />
        );
      })}
    </g>
  );
}

type SilhouetteVariant = "heroine" | "hero" | "min";

/**
 * Standing silhouettes drawn from a shared origin at the figure's feet.
 * `rim` paints a light edge so the figure separates from the background.
 */
export function Silhouette({
  variant = "heroine",
  x,
  y,
  scale = 1,
  color = "#05070d",
  rim,
  flip = false,
}: {
  variant?: SilhouetteVariant;
  x: number;
  y: number;
  scale?: number;
  color?: string;
  rim?: string;
  flip?: boolean;
}) {
  const transform = `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

  if (variant === "hero") {
    return (
      <g transform={transform}>
        {rim ? (
          <g stroke={rim} strokeWidth={2.4} opacity={0.55} fill="none">
            <path d="M-12,-152 C-34,-142 -43,-108 -45,-70" />
            <path d="M12,-152 C34,-142 43,-108 45,-70" />
          </g>
        ) : null}
        <path
          d="M0,-176 C-9,-176 -16,-168 -16,-157 C-16,-146 -9,-138 0,-138 C9,-138 16,-146 16,-157 C16,-168 9,-176 0,-176 Z"
          fill={color}
        />
        <path
          d="M-11,-152 C-27,-148 -40,-134 -45,-104 L-49,-6 L-25,-6 L-17,-46 L-9,-10 L-5,-10 L-2,-58 L2,-58 L5,-10 L9,-10 L17,-46 L25,-6 L49,-6 L45,-104 C40,-134 27,-148 11,-152 Z"
          fill={color}
        />
        <path
          d="M-9,-152 C-26,-138 -35,-112 -46,-92 L-39,-84 C-27,-104 -18,-124 -6,-136 Z"
          fill={color}
        />
        <path
          d="M9,-152 C26,-138 35,-112 46,-92 L39,-84 C27,-104 18,-124 6,-136 Z"
          fill={color}
        />
      </g>
    );
  }

  if (variant === "min") {
    return (
      <g transform={transform}>
        {rim ? (
          <g stroke={rim} strokeWidth={2.4} opacity={0.55} fill="none">
            <path d="M-13,-148 C-32,-138 -39,-104 -38,-72" />
            <path d="M13,-148 C32,-138 39,-104 38,-72" />
          </g>
        ) : null}
        <path
          d="M-18,-166 C-18,-186 18,-186 18,-166 C22,-150 16,-138 0,-138 C-16,-138 -22,-150 -18,-166 Z"
          fill={color}
        />
        <path
          d="M0,-148 C-13,-148 -24,-140 -31,-126 L-33,-96 L-24,-96 L-18,-110 L-12,-96 L12,-96 L18,-110 L24,-96 L33,-96 L31,-126 C24,-140 13,-148 0,-148 Z"
          fill={color}
        />
        <path
          d="M-16,-120 C-30,-112 -34,-80 -33,-50 L-38,-4 L-14,-4 L-10,-40 L-6,-4 L6,-4 L10,-40 L14,-4 L38,-4 L33,-50 C34,-80 30,-112 16,-120 Z"
          fill={color}
        />
        <path d="M-26,-118 C-40,-102 -44,-76 -40,-58 L-33,-60 C-35,-80 -31,-100 -22,-112 Z" fill={color} />
        <path d="M26,-118 C40,-102 44,-76 40,-58 L33,-60 C35,-80 31,-100 22,-112 Z" fill={color} />
      </g>
    );
  }

  return (
    <g transform={transform}>
      {rim ? (
        <g stroke={rim} strokeWidth={2.4} opacity={0.55} fill="none">
          <path d="M-13,-146 C-30,-136 -37,-104 -38,-74" />
          <path d="M13,-146 C30,-136 37,-104 38,-74" />
        </g>
      ) : null}
      <path
        d="M-19,-170 C-30,-158 -30,-138 -22,-126 L-20,-92 L20,-92 L22,-126 C30,-138 30,-158 19,-170 Z"
        fill={color}
      />
      <path
        d="M0,-176 C-9,-176 -16,-168 -16,-157 C-16,-146 -9,-138 0,-138 C9,-138 16,-146 16,-157 C16,-168 9,-176 0,-176 Z"
        fill={color}
      />
      <path
        d="M-8,-146 C-22,-142 -28,-128 -31,-108 L-34,-2 L-14,-2 L-10,-40 L-6,-2 L6,-2 L10,-40 L14,-2 L34,-2 L31,-108 C28,-128 22,-142 8,-146 Z"
        fill={color}
      />
      <path d="M-22,-138 C-36,-120 -39,-92 -36,-70 L-29,-72 C-31,-96 -27,-118 -16,-132 Z" fill={color} />
      <path d="M22,-138 C36,-120 39,-92 36,-70 L29,-72 C31,-96 27,-118 16,-132 Z" fill={color} />
    </g>
  );
}

/** A simple, readable blade used by the action scenes. */
export function Sword({
  x,
  y,
  angle = 0,
  length = 170,
  scale = 1,
  blade = "#eaf2fb",
}: {
  x: number;
  y: number;
  angle?: number;
  length?: number;
  scale?: number;
  blade?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <rect x={-32} y={-5} width={24} height={10} rx={4} fill="#33251c" />
      <rect x={-12} y={-14} width={9} height={28} rx={3.5} fill="#c9a15f" />
      <path
        d={`M-4,-5 L${length - 22},-4 L${length},1 L${length - 22},6 L-4,5 Z`}
        fill={blade}
      />
      <path
        d={`M-4,-5 L${length - 22},-4 L${length},1 L${length - 22},0 Z`}
        fill="#ffffff"
        opacity="0.8"
      />
    </g>
  );
}

/** Soft ground shadow under a standing figures' feet. */
export function GroundShadow({ x, y, width = 120 }: { x: number; y: number; width?: number }) {
  return (
    <ellipse cx={x} cy={y} rx={width / 2} ry={9} fill="#000" opacity={0.35} />
  );
}
