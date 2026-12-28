export function isValidMediaUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export type Mp3Bitrate = "128k" | "192k" | "320k";