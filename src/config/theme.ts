export type FontFamily = "inter" | "manrope" | "poppins";
export type RadiusPreset = "none" | "sm" | "default" | "lg" | "full";
export type TastePreset =
  | "saas-indigo"
  | "warm-editorial"
  | "glass-dark"
  | "brutalist-mono";
export type MotionIntensity = "none" | "subtle" | "expressive";

// Changing these values rebrands the whole app without touching components.
// taste:  selects the color + surface preset block in globals.css via
//         `[data-taste="..."]` on <html> (set in src/app/layout.tsx).
// font:   swap the import in src/app/layout.tsx to match.
// radius: drives the --radius token (and the derived --radius-sm..--radius-4xl
//         scale) in globals.css.
// motion: drives src/providers/motion-provider.tsx's MotionConfig. Independent
//         of taste — e.g. "brutalist-mono" defaults look best with "none", but
//         nothing enforces that pairing.
export const themeConfig = {
  taste: "warm-editorial" as TastePreset,
  font: "inter" as FontFamily,
  radius: "default" as RadiusPreset,
  motion: "subtle" as MotionIntensity,
};

export const radiusPresetMap: Record<RadiusPreset, string> = {
  none: "0rem",
  sm: "0.25rem",
  default: "0.625rem",
  lg: "0.75rem",
  full: "9999px",
};

// Consumed by src/providers/motion-provider.tsx to configure Motion's
// MotionConfig once, globally, instead of per-component reduced-motion checks.
export const motionIntensityMap: Record<
  MotionIntensity,
  {
    reducedMotion: "always" | "user";
    transition: { duration: number; ease: "easeOut" };
  }
> = {
  none: { reducedMotion: "always", transition: { duration: 0, ease: "easeOut" } },
  subtle: { reducedMotion: "user", transition: { duration: 0.25, ease: "easeOut" } },
  expressive: { reducedMotion: "user", transition: { duration: 0.4, ease: "easeOut" } },
};
