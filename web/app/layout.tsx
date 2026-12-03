import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./premium.css";
export const metadata: Metadata = {
  title: "Still — A little closer, always.",
  description: "A calmer way to care. Stay close to your loved one's daily rhythm with Still.",
};
export const viewport: Viewport = { themeColor: "#123f43", width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
