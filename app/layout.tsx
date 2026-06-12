import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nocturnals CardioAI | AI Powered Cardiology Research Assistant",
  description:
    "Nocturnals CardioAI is a one page MVP exploring the future of AI powered cardiology intelligence through a locally simulated research assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
