export const BACKEND_URL =
  import.meta.env.VITE_URL_BACKEND ?? "http://localhost:6001";

export const assetUrl = (fileName) => `${BACKEND_URL}/assets/${fileName}`;
