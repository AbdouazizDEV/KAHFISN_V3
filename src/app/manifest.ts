import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.slogan}`,
    short_name: site.name,
    description: site.description,
    start_url: "/fr",
    scope: "/",
    display: "standalone",
    background_color: "#0b0f0c",
    theme_color: "#0b0f0c",
    icons: [
      { src: "/images/logo.png", sizes: "690x493", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
