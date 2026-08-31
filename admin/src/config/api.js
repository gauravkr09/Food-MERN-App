export const API_URL = String(import.meta.env.VITE_API_URL || "http://localhost:9000").replace(
  /\/$/,
  ""
);

export const STOREFRONT_URL = String(
  import.meta.env.VITE_STOREFRONT_URL || "http://localhost:5173"
).replace(/\/$/, "");

export const adminAuthConfig = () => ({
  headers: {
    Authorization: "Bearer " + (localStorage.getItem("adminToken") || ""),
  },
});

export const resolveImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  return API_URL + (image.startsWith("/") ? image : "/" + image);
};
