// ASCII is produced locally. A separately compressed, higher-resolution image is included
// in encrypted private-Blob shares for the reveal and gallery.
export async function photoToAscii(photo: Blob): Promise<string> {
  const src = URL.createObjectURL(photo);
  try {
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = document.createElement("canvas");
    const width = 52;
    const height = Math.max(8, Math.min(36, Math.round((image.naturalHeight / image.naturalWidth) * width * 0.48)));
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("ASCII conversion is unavailable in this browser.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(image, 0, 0, width, height);
    const pixels = ctx.getImageData(0, 0, width, height).data;
    const ramp = "@%#*+=-:. ";
    const lines: string[] = [];
    for (let y = 0; y < height; y++) {
      let line = "";
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const brightness = (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) / 255;
        const index = Math.min(ramp.length - 1, Math.floor(brightness * (ramp.length - 1)));
        line += ramp[index];
      }
      lines.push(line.trimEnd());
    }
    return lines.join("\n");
  } finally {
    URL.revokeObjectURL(src);
  }
}

/**
 * Shared links now point to a private encrypted Blob snapshot, not a multi-megabyte URL.
 * Prior versions capped all image previews at 8k-12k characters and ~360 px, which
 * heavily blurred full-width photo slideshows. Keep a bounded share payload here:
 *  - up to 1280 px on the longest edge for a normal gallery
 *  - progressively lower canvas size/quality until the requested budget fits
 *  - a smaller budget when an uploaded MP3 accompanies the note, keeping the
 *    full share request under the hosting platform's serverless body limit.
 * Full-resolution originals remain in browser IndexedDB.
 */
export async function photoToSharedPreview(photo: Blob, maxLength = 220_000): Promise<string> {
  const url = URL.createObjectURL(photo);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    if (!naturalWidth || !naturalHeight) throw new Error("Could not read the picture.");

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("Image preview creation is unavailable in this browser.");

    for (const maxEdge of [1280, 1100, 960, 800, 700, 600, 480, 360, 280]) {
      const scale = Math.min(1, maxEdge / Math.max(naturalWidth, naturalHeight));
      canvas.width = Math.max(1, Math.round(naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(naturalHeight * scale));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

      for (const quality of [0.94, 0.9, 0.84, 0.78, 0.7, 0.62, 0.54]) {
        const webp = canvas.toDataURL("image/webp", quality);
        const preview = webp.startsWith("data:image/webp;base64,") ? webp : canvas.toDataURL("image/jpeg", quality);
        if (preview.length <= maxLength) return preview;
      }
    }
    throw new Error("This picture is too detailed for the shared photo budget. Try a smaller photo.");
  } finally {
    URL.revokeObjectURL(url);
  }
}
