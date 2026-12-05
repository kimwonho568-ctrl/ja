import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NEXUS ARENA — Coinflip", description: "Competitive item-based coinflip arena." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
