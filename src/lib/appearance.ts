// Preferences deliberately live outside the profile and study record.
export const appearanceKey = "cryonex:appearance:v1";

export type Appearance = { theme: "light" | "dark" | "system"; large: boolean };
export const defaultAppearance: Appearance = { theme: "system", large: false };

export function parseAppearance(raw: string | null): Appearance {
  try {
    const value = JSON.parse(raw || "{}");
    const theme = value?.theme;
    return {
      theme: theme === "dark" || theme === "light" ? theme : "system",
      large: value?.large === true,
    };
  } catch {
    return defaultAppearance;
  }
}

// Keep the v1 key and theme/size fields for existing readers. Only whitelisted
// values are accepted; notes, test attempts and account data never live here.
export type StudyAppearance = Appearance & {
  style: "studio" | "folio" | "grid";
  layout: "steps" | "full";
  focus: boolean;
  reduceMotion: boolean;
};

export const defaultStudyAppearance: StudyAppearance = {
  ...defaultAppearance, style: "studio", layout: "steps", focus: false, reduceMotion: false,
};

export function parseStudyAppearance(raw: string | null): StudyAppearance {
  try {
    const value = JSON.parse(raw || "{}");
    return {
      ...parseAppearance(raw),
      style: value?.style === "folio" || value?.style === "grid" ? value.style : "studio",
      layout: value?.layout === "full" ? "full" : "steps",
      focus: value?.focus === true,
      reduceMotion: value?.reduceMotion === true,
    };
  } catch {
    return defaultStudyAppearance;
  }
}

export function resolveTheme({ theme }: Appearance, prefersDark: boolean) {
  return theme === "system" ? (prefersDark ? "dark" : "light") : theme;
}

// Set the initial palette before the body paints. No storage value is inserted
// into the page as HTML or CSS, even if preferences have been corrupted.
export const appearanceBoot = `(function () {
  var p = {}, root = document.documentElement;
  try { p = JSON.parse(localStorage.getItem("${appearanceKey}")) || {}; } catch (_) {}
  root.dataset.theme = p.theme === "dark" || (p.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  if (p.large === true) root.dataset.large = "true";
  root.dataset.style = p.style === "folio" || p.style === "grid" ? p.style : "studio";
  if (p.reduceMotion === true) root.dataset.reduceMotion = "true";
})();`;
