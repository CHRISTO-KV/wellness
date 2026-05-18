import type { Metadata } from "next";
import { SmoothScroll } from "./SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calmora | Premium Wellness Coaching",
  description:
    "Premium wellness coaching for stress relief, fitness, nutrition, meditation, lifestyle transformation, and mind-body balance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
