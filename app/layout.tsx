import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explain a Concept",
  description:
    "Pick a concept. Explain it in your own words. Get specific feedback on where the explanation breaks down — then try again.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-text-soft min-h-screen px-5 py-8 sm:py-10">
        {children}
      </body>
    </html>
  );
}
