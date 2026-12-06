import type { Metadata } from "next";
import "./globals.css";
import "./dearplume.css";

export const metadata: Metadata = {
  title: "Notelle* — little notes, meaningful moments",
  description: "A private little space for heartfelt notes, cherished photos, QR sharing, and password-protected delivery.",
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico", other: [{ rel: "icon", url: "/icon.svg", type: "image/svg+xml" }] },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
