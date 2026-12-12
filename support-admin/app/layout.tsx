import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SPOTLESS SUPPORT | Admin",
  description: "Internal customer support ticket dashboard."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}