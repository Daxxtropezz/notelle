/** Occasion styles are optional. Existing notes without a style use app colors. */
export const NOTE_THEMES = [
  { id: "wedding", name: "Wedding", icon: "💍", description: "Ivory, champagne & warm gold", backgroundColor: "#FFF7EB", flyingColor: "#B38A50", textColor: "#584638", paper: "#FFFCF5", tint: "#F5EAD5", border: "#E9D4B4" },
  { id: "confession", name: "Confession", icon: "💗", description: "Blush, berry & soft rose", backgroundColor: "#FFF0F5", flyingColor: "#C35E87", textColor: "#653E51", paper: "#FFFAFC", tint: "#FBE2EC", border: "#F0C3D3" },
  { id: "friendship", name: "Friendship", icon: "🫶", description: "Peach, apricot & lavender", backgroundColor: "#FFF5ED", flyingColor: "#B86D9C", textColor: "#57445C", paper: "#FFFBF6", tint: "#F7E5EF", border: "#E6CBE0" },
  { id: "thank-you", name: "Thank You", icon: "🌿", description: "Sage, cream & eucalyptus", backgroundColor: "#EFF7F0", flyingColor: "#598A71", textColor: "#395847", paper: "#FBFFF9", tint: "#E4F0E6", border: "#C8DED0" },
] as const;

export type NoteTheme = (typeof NOTE_THEMES)[number]["id"];
export function isNoteTheme(value: unknown): value is NoteTheme {
  return NOTE_THEMES.some((theme) => theme.id === value);
}
export function getNoteTheme(value?: NoteTheme) {
  return NOTE_THEMES.find((theme) => theme.id === value);
}
export function noteThemeVars(value?: NoteTheme): Record<string, string> {
  const theme = getNoteTheme(value);
  return theme ? {
    "--occasion-bg": theme.backgroundColor,
    "--occasion-paper": theme.paper,
    "--occasion-ink": theme.textColor,
    "--occasion-accent": theme.flyingColor,
    "--occasion-tint": theme.tint,
    "--occasion-border": theme.border,
  } : {};
}
