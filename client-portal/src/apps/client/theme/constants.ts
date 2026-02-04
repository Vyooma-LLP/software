/**
 * Client Portal Theme Constants
 * Single source of truth for all theme values
 */

// ===== SURFACE SYSTEM =====
export const SURFACE = {
    /** Main card surface: white/95 with border and shadow */
    card: "bg-white/95 border border-[#d3ccb5]/40 rounded-[1.5rem] shadow-md",

    /** Compact card surface (for sidebar) */
    cardCompact: "bg-white/95 border border-[#d3ccb5]/40 rounded-lg shadow-md",

    /** Inner element surface with subtle background */
    inner: "bg-white/60",

    /** Hero card with slight emphasis */
    hero: "bg-white/95 border border-[#d3ccb5]/40 rounded-[2rem] shadow-lg",
} as const;

// ===== COLOR PALETTE =====
export const COLORS = {
    /** Primary blue gradient (Benefits with Vyooma, active states) */
    blueGradient: "from-[#2d4a7c] to-[#1e3557]",

    /** Blue gradient hover state */
    blueGradientHover: "from-[#1e3557] to-[#2d4a7c]",

    /** Chart blue gradient */
    chartBlue: "from-[#2d4a7c] to-[#4a6fa8]",

    /** Primary text color */
    textPrimary: "text-[#2a261c]",

    /** Muted/secondary text color */
    textMuted: "text-[#8c8570]",

    /** Border color */
    border: "border-[#d3ccb5]",

    /** Background beige */
    bgBeige: "#e5dec9",
} as const;

// ===== LAYOUT GEOMETRY =====
export const GEOMETRY = {
    /** Main corner radius with overdraw */
    cornerRadius: 56.5,

    /** Top-right notch width */
    notchWidth: 440,

    /** Top-right notch depth */
    notchDepth: 72,

    /** SVG bleed for seamless rendering */
    svgBleed: 1,
} as const;

// ===== TYPOGRAPHY =====
export const TYPOGRAPHY = {
    /** Card title */
    cardTitle: "text-sm font-black",

    /** Section heading */
    heading: "text-base font-black",

    /** Large display text */
    display: "text-2xl font-black tracking-tight",

    /** Small label */
    label: "text-[7px] font-bold uppercase tracking-wider",

    /** Tiny label */
    labelTiny: "text-[8px] font-bold uppercase tracking-wider",
} as const;

// ===== PILL SIZES =====
export const PILL = {
    width: 90,
    height: 60,
} as const;

// ===== HELPER UTILITIES =====

/**
 * Get full card class string
 */
export const getCardClass = (compact = false): string =>
    compact ? SURFACE.cardCompact : SURFACE.card;

/**
 * Get blue gradient classes with optional hover
 */
export const getBlueGradient = (withHover = false): string =>
    `bg-gradient-to-br ${COLORS.blueGradient}${withHover ? ` hover:${COLORS.blueGradientHover}` : ''}`;
