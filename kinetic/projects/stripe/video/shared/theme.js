// Shared Theme A — Paper & Electric Indigo (Light-Mode BetterWay Visual System)
// Used across all 14 sections of "How Stripe Quietly Took Over Internet Payments"

export const COLORS = {
  // Paper canvas & surfaces
  bg: "#F8F9FB",
  bgSubtle: "#F1F3F7",
  gridDot: "rgba(17, 19, 24, 0.115)",
  gridLine: "rgba(17, 19, 24, 0.048)",
  card: "#FFFFFF",
  cardMuted: "#F4F5F8",
  border: "#E5E7EB",
  borderStrong: "#CBD5E1",

  // Typography
  ink: "#111318",
  slate: "#5A6072",
  slateLight: "#8A91A4",

  // Semantic accents
  indigo: "#5B4BFF",
  indigoHover: "#4B3BE8",
  indigoSoft: "#EEF0FF",
  indigoBorder: "rgba(91, 75, 255, 0.28)",
  indigoGlow: "rgba(91, 75, 255, 0.16)",

  crimson: "#E11D48",
  crimsonSoft: "#FFF1F2",
  crimsonBorder: "rgba(225, 29, 72, 0.25)",

  emerald: "#10B981",
  emeraldSoft: "#ECFDF5",
  emeraldBorder: "rgba(16, 185, 129, 0.28)",

  amber: "#F59E0B",
  amberSoft: "#FFFBEB",

  // Brand reference tones (for comparisons)
  paypalNavy: "#003087",
  paypalBlue: "#0079C1",
  paypalYellow: "#FFC439",
  bankSlate: "#94A3B8",
  bankSlateFill: "#E2E8F0",
};

export const SAFE = {
  x: 100,
  y: 80,
};

export function fontFamily(env) {
  return (env && env.style && env.style.font) ? env.style.font : "Inter";
}

export function fontSpec(weight, size, env) {
  return `${weight} ${size}px "${fontFamily(env)}", system-ui, -apple-system, sans-serif`;
}
