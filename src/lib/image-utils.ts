const BASE = import.meta.env.VITE_IMAGE_URL;

export const getPosterUrl = (
  path: string | null,
  size = "w500"
): string =>
  path
    ? `${BASE}/${size}${path}`
    : "https://placehold.co/500x750?text=Sin+imagen";

export const getBackdropUrl = (
  path: string | null,
  size = "w1280"
): string =>
  path
    ? `${BASE}/${size}${path}`
    : "https://placehold.co/1280x720?text=Sin+imagen";