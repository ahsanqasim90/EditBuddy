import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xenvoradigital.com"),
  title: {
    default: "AI Video Caption Generator & Editor | Xenvora Digital",
    template: "%s | Xenvora Digital",
  },
  description: "Create synced, animated video captions with AI transcription, word-level timing, multilingual support, custom typography and MP4 or SRT export.",
  applicationName: "Xenvora Digital by Edit Buddy",
  authors: [{ name: "Xenvora Digital", url: "https://xenvoradigital.com" }],
  creator: "Xenvora Digital",
  publisher: "Xenvora Digital",
  category: "Video editing software",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
