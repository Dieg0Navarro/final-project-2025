// in frontend/src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IngeXus Dashboard",
  description: "Insider Threat Detection",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Use our new theme color for the background */}
      <body className={`${inter.className} bg-background text-primary-text`}>
        {children}
      </body>
    </html>
  );
}