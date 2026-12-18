import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Xenvora Digital by Edit Buddy",
    short_name: "Xenvora",
    description: "AI video caption generator and animated subtitle editor.",
    start_url: "/",
    display: "standalone",
    background_color: "#070b0d",
    theme_color: "#b7ff2a",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
