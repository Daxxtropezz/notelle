import type { PicturePresentation } from "@/lib/picturePresentation";

export type ShareUnit = "minutes" | "hours" | "days";
export type LocalUnit = "days" | "weeks" | "months";
export type FlyingIconName = "heart" | "star" | "flower" | "sparkles" | "moon" | "cloud" | "gift" | "butterfly";
export const FLYING_ICONS: FlyingIconName[] = ["heart", "star", "flower", "sparkles", "moon", "cloud", "gift", "butterfly"];

export type AppSettings = {
  localRetention: { mode: "never" | "after"; value: number; unit: LocalUnit };
  shareRetention: { value: number; unit: ShareUnit };
  typingSpeedMs: number;
  /** Picture sequence for newly generated protected links. */
  picturePresentation: PicturePresentation;
  backgroundColor: string;
  flyingIcon: FlyingIconName;
  flyingColor: string;
  /** Preferred text color. Dearplume auto-corrects contrast in rendered views. */
  textColor: string;
  /** Where the recipient sees the message relative to the photo. */
  messagePlacement: "below" | "right";
  /** Where the soundtrack controls appear in the recipient view. */
  musicPlacement: "below" | "top-left" | "top-right" | "floating-bottom-right"; // top-right accepted for legacy shares
};
/** Older encrypted links do not carry the optional layout fields. */
export type SharedAppearance = Pick<AppSettings, "typingSpeedMs" | "backgroundColor" | "flyingIcon" | "flyingColor"> &
  Partial<Pick<AppSettings, "messagePlacement" | "musicPlacement" | "textColor" | "picturePresentation">>;
