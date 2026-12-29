import defaultImage from "@/assets/images/default.jpg";

export const imageUrl = (
  path,
  fallback = defaultImage,
  folder = "/upload",
) => {
  if (!path) return fallback?.trim?.() ? fallback : defaultImage;

  return `${import.meta.env.VITE_IMAGE_BASE_URL}${folder}/${path.replace(/\s+/g, "-")}`;
};
