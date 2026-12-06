/** Recipient picture behavior. Older shared links default to ASCII first. */
export type PicturePresentation = "ascii-then-slideshow" | "slideshow-while-typing";
export const DEFAULT_PICTURE_PRESENTATION: PicturePresentation = "ascii-then-slideshow";

export function isPicturePresentation(value: unknown): value is PicturePresentation {
  return value === "ascii-then-slideshow" || value === "slideshow-while-typing";
}

export function picturePlayback(mode: PicturePresentation | undefined, typingComplete: boolean, photoCount: number) {
  const slideshowWhileTyping = mode === "slideshow-while-typing";
  const showPhotos = photoCount > 0 && (slideshowWhileTyping || typingComplete);
  return {
    showPhotos,
    advanceAutomatically: photoCount > 1 && showPhotos,
    showControls: photoCount > 1 && showPhotos,
  };
}
