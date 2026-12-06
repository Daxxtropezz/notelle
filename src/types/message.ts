import type { NoteTheme } from "@/lib/noteThemes";
/** Locally stored original image. Each picture has a stable selection ID. */
export type MessagePhoto = { id: string; blob: Blob; name?: string };
export const MAX_NOTE_PHOTOS = 8;
export const MAX_LOCAL_PHOTO_BYTES = 6_000_000;
export const MAX_TOTAL_LOCAL_PHOTO_BYTES = 24_000_000;
import type { LocalUnit, AppSettings } from "./settings";
/** A note-specific policy overrides Settings > Local note retention. */
export type NoteExpiration =
  | { mode: "never" }
  | { mode: "after"; value: number; unit: LocalUnit; expiresAt: number };
/** A note can override the app defaults without affecting other notes. */
export type NotePresentation = Partial<Pick<AppSettings, "messagePlacement" | "musicPlacement" | "picturePresentation">>;
export const NOTE_PRESENTATION_KEYS = ["messagePlacement", "musicPlacement", "picturePresentation"] as const;
export function validNotePresentation(value: unknown): value is NotePresentation {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const p = value as Record<string, unknown>;
  return Object.keys(p).every((key) => NOTE_PRESENTATION_KEYS.includes(key as typeof NOTE_PRESENTATION_KEYS[number])) &&
    (p.messagePlacement === undefined || p.messagePlacement === "right" || p.messagePlacement === "below") &&
    (p.musicPlacement === undefined || ["floating-bottom-right", "top-left", "top-right", "below"].includes(String(p.musicPlacement))) &&
    (p.picturePresentation === undefined || ["ascii-then-slideshow", "slideshow-while-typing"].includes(String(p.picturePresentation)));
}
export function resolvedNotePresentation(note: Pick<Message, "presentation">, defaults: Pick<AppSettings, "messagePlacement" | "musicPlacement" | "picturePresentation">) {
  return {
    messagePlacement: note.presentation?.messagePlacement ?? defaults.messagePlacement,
    musicPlacement: note.presentation?.musicPlacement ?? defaults.musicPlacement,
    picturePresentation: note.presentation?.picturePresentation ?? defaults.picturePresentation,
  };
}
export type Message = {
  id: string;
  title: string;
  message: string;
  /** Optional occasion palette; undefined preserves the app's custom colors. */
  theme?: NoteTheme;
  createdAt: number;
  updatedAt: number;
  /** Absent means follow the global local retention policy; independent of share-link expiration. */
  localExpiration?: NoteExpiration;
  /** Per-note layout choices, saved in IndexedDB and JSON backups. */
  presentation?: NotePresentation;
  /** Legacy v0.1.8 single photo; still readable without a migration. */
  photo?: Blob;
  /** Ordered image collection for v0.1.9 and later. */
  photos?: MessagePhoto[];
  /** ID of the image that gets the ASCII treatment first. */
  mainPhotoId?: string;
  music?: Blob;
  musicName?: string;
  musicLink?: string;
};
export type BackupPhoto = { id: string; photoDataUrl: string; name?: string };
export type MessageBackup = Omit<Message, "photo" | "photos" | "music"> & {
  /** Kept for old JSON backup compatibility. */
  photoDataUrl?: string;
  photos?: BackupPhoto[];
  musicDataUrl?: string;
};
/** A v0.1.8 single photo is automatically presented as the first gallery item. */
export function messagePhotos(note: Message): MessagePhoto[] {
  if (note.photos?.length) return note.photos;
  return note.photo ? [{ id: "legacy-main", blob: note.photo, name: "Original picture" }] : [];
}
export function selectedMainPhoto(note: Message): MessagePhoto | undefined {
  const photos = messagePhotos(note);
  return photos.find((photo) => photo.id === note.mainPhotoId) ?? photos[0];
}
