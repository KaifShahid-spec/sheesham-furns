export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sheesham Furns",
    short_name: "Sheesham Furns",
    description: "Premium Solid Sheesham Wood Furniture in Pakistan",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#B8763E",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}