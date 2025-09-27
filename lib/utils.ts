import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(
  duration: number | string | undefined
): string | undefined {
  if (!duration) return undefined;

  const durationNum =
    typeof duration === "string" ? parseInt(duration, 10) : duration;
  if (isNaN(durationNum)) return undefined;

  // Convert milliseconds to seconds if needed (SoundCloud uses ms, YouTube uses seconds)
  const seconds =
    durationNum > 10000 ? Math.floor(durationNum / 1000) : durationNum;

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function formatFileSize(
  size: string | number | undefined
): string | undefined {
  if (!size) return undefined;

  const sizeNum = typeof size === "string" ? parseFloat(size) : size;
  if (isNaN(sizeNum)) return undefined;

  const units = ["B", "KB", "MB", "GB"];
  let unitIndex = 0;
  let fileSize = sizeNum;

  while (fileSize >= 1024 && unitIndex < units.length - 1) {
    fileSize /= 1024;
    unitIndex++;
  }

  return `${fileSize.toFixed(1)} ${units[unitIndex]}`;
}

export function formatBitrate(
  bitrate: string | number | undefined
): string | undefined {
  if (!bitrate) return undefined;

  const bitrateNum =
    typeof bitrate === "string" ? parseInt(bitrate, 10) : bitrate;
  if (isNaN(bitrateNum)) return undefined;

  return `${bitrateNum} kbps`;
}

export const isSoundCloudUrl = (input: string) => {
  const urlPattern =
    /^https?:\/\/(www\.)?(soundcloud\.com|snd\.sc|on\.soundcloud\.com)/;
  return urlPattern.test(input.trim());
};

export const isYouTubeUrl = (input: string) => {
  const urlPattern =
    /^https?:\/\/(www\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)/;
  return urlPattern.test(input.trim());
};

export const isSpotifyUrl = (input: string) => {
  const urlPattern =
    /^https?:\/\/(open\.spotify\.com|spotify\.link|spotify\.com)/;
  return urlPattern.test(input.trim());
};

